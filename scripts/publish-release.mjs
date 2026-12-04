import { createHash } from "node:crypto";

const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");

export function nextReleaseVersion(...versions) {
  const parsed = versions.map((version) => {
    if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error(`Unsupported release version: ${version}`);
    return version.split(".").map(Number);
  });
  parsed.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
  const [major, minor, patch] = parsed.at(-1);
  return `${major}.${minor}.${patch + 1}`;
}

// Keep the release unbuildable until its complete, immutable source snapshot
// has been uploaded and read back. A failed/partial upload must never queue it.
export async function publishRelease({ packageName, version, commitSha, sources, post }) {
  const entries = Object.entries(sources);
  if (!entries.length) throw new Error("Cannot publish an empty release.");
  for (const [file, bytes] of entries) {
    if (bytes.length > 3 * 1024 * 1024)
      throw new Error(`Source exceeds the safe registry request size: ${file}. Split downloadable archives before publishing.`);
  }

  const { package_release: release } = await post("package_releases/create", {
    package_name: packageName, version, commit_sha: commitSha,
    is_latest: true, ready_to_build: false,
  });
  const identity = { package_release_id: release.package_release_id };

  for (const [file, bytes] of entries) {
    const text = bytes.toString("utf8");
    await post("package_files/create", {
      ...identity, file_path: file,
      ...(Buffer.from(text, "utf8").equals(bytes)
        ? { content_text: text }
        : { content_base64: bytes.toString("base64") }),
    });
  }

  const { filesystem_map: remote } = await post("package_releases/get_filesystem_map", identity);
  if (Object.keys(remote).length !== entries.length)
    throw new Error(`Release source has ${Object.keys(remote).length} files; expected ${entries.length}. Release remains unready.`);
  for (const [file, bytes] of entries) {
    const uploaded = remote[file];
    if (typeof uploaded !== "string" || ![Buffer.from(uploaded, "utf8"), Buffer.from(uploaded, "base64")].some((value) => digest(value) === digest(bytes)))
      throw new Error(`Missing or changed release source: ${file}. Release remains unready.`);
  }

  await post("package_releases/update", { ...identity, ready_to_build: true });
  return release;
}
