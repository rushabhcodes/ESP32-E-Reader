import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { nextReleaseVersion, publishRelease } from "./publish-release.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
if (execFileSync("git", ["status", "--porcelain"], { cwd: root, encoding: "utf8" }).trim())
  throw new Error("Commit all release changes before publishing.");
const api = "https://registry-api.tscircuit.com/";
async function post(route, body, token) {
  const response = await fetch(new URL(route, api), {
    method: "POST", headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body), signal: AbortSignal.timeout(120000),
  });
  if (!response.ok) throw new Error(`Registry ${route}: HTTP ${response.status}`);
  const result = await response.json();
  if (!result.ok) throw new Error(`Registry ${route}: ${result.error?.message ?? "request failed"}`);
  return result;
}

// Publish committed runtime files without local caches or dotfiles.
// Preserve original STEP models in Git and the downloadable ZIPs while
// omitting individual STEP copies and reconstructed preview binaries from
// the browser's build source.
const temporary = await mkdtemp(path.join(tmpdir(), "reader-release-"));
try {
  const archive = path.join(temporary, "source.tar"), project = path.join(temporary, "project");
  await mkdir(project);
  execFileSync("git", ["archive", "--format=tar", "--output", archive, "HEAD"], { cwd: root });
  execFileSync("tar", ["-xf", archive, "-C", project]);
  const committed = execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8" }).split("\0").filter(Boolean);
  const reconstructed = (file) => /\.(step|png|glb|stl)$/i.test(file) ||
    (file.startsWith("assets/enclosure/pla/") && /\.(3mf|zip)$/i.test(file));
  for (const file of committed.filter(reconstructed))
    await rm(path.join(project, file));
  const files = committed.filter((file) => !file.split("/").some((part) => part.startsWith(".")) && !reconstructed(file) && !file.startsWith("dist/") && !file.startsWith("node_modules/"));
  const pkg = JSON.parse(await readFile(path.join(project, "package.json"), "utf8"));
  const packageName = pkg.name.replace(/^@tsci\//, "").replace(".", "/");
  const config = JSON.parse(await readFile(path.join(homedir(), ".config/tscircuit-nodejs/config.json"), "utf8").catch((error) => {
    if (error.code === "ENOENT") throw new Error("Run tsci login before publishing.");
    throw error;
  }));
  if (!config.sessionToken) throw new Error("Run tsci login before publishing.");
  const authenticatedPost = (route, body) => post(route, body, config.sessionToken);
  const { package: remotePackage } = await authenticatedPost("packages/get", { name: packageName });
  const version = nextReleaseVersion(pkg.version, remotePackage.latest_version ?? pkg.version);
  const sources = Object.fromEntries(await Promise.all(files.map(async (file) => [file, await readFile(path.join(project, file))])));
  sources["package.json"] = Buffer.from(JSON.stringify({ ...pkg, version }, null, 2) + "\n");
  const commitSha = execFileSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8" }).trim();
  // Each release resolves models from its own immutable Git snapshot, including
  // binary inputs omitted from the registry's runtime-source upload.
  sources["cad-asset-source.json"] = Buffer.from(JSON.stringify({
    repository: "rushabhcodes/ESP32-E-Reader", commit: commitSha,
  }, null, 2) + "\n");
  await publishRelease({ packageName, version, commitSha, sources, post: authenticatedPost });
  console.log(`Verified ${files.length} committed runtime files for ${packageName}@${version}; queued cloud build.`);
} finally {
  await rm(temporary, { recursive: true, force: true });
}
