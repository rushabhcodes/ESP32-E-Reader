import assert from "node:assert/strict";
import test from "node:test";
import { nextReleaseVersion, publishRelease } from "./publish-release.mjs";

const preview = "assets/enclosure/preview-sources/printable-front.png.json";
const sources = {
  "package.json": Buffer.from('{"version":"1.0.90"}'),
  [preview]: Buffer.from('{"base64":"aW1hZ2U="}'),
  "assets/models.zip": Buffer.from([0x50, 0x4b, 0xff, 0x00]),
};

function registry({ beforeUpload = async () => {}, readBack = (files) => files } = {}) {
  const state = { files: {}, ready: false, builds: [] };
  return {
    state,
    async post(route, body) {
      if (route === "package_releases/create") {
        assert.equal(body.ready_to_build, false);
        return { package_release: { package_release_id: "release-id", version: body.version } };
      }
      assert.equal(body.package_release_id, "release-id");
      if (route === "package_files/create") {
        await beforeUpload(body.file_path);
        state.files[body.file_path] = body.content_text ?? body.content_base64;
      } else if (route === "package_releases/get_filesystem_map") {
        return { filesystem_map: readBack({ ...state.files }) };
      } else if (route === "package_releases/update") {
        state.ready = body.ready_to_build;
        if (state.ready) state.builds.push({ ...state.files });
      } else {
        assert.fail(`Unexpected registry request: ${route}`);
      }
      return { ok: true };
    },
  };
}

function publish(post, snapshot = sources) {
  return publishRelease({
    packageName: "rushabhcodes/ESP32-E-Reader", version: "1.0.90",
    commitSha: "verified-commit", sources: snapshot, post,
  });
}

test("a slow preview upload cannot start a build with an incomplete source snapshot", async () => {
  let releaseUpload, uploadStarted;
  const uploading = new Promise((resolve) => { uploadStarted = resolve; });
  const heldUpload = new Promise((resolve) => { releaseUpload = resolve; });
  const { state, post } = registry({ beforeUpload: async (file) => {
    if (file === preview) { uploadStarted(); await heldUpload; }
  } });
  const publication = publish(post);
  await uploading;
  assert.equal(state.ready, false);
  assert.equal(state.builds.length, 0);
  releaseUpload();
  await publication;
  assert.equal(state.builds.length, 1);
  assert.equal(state.builds[0][preview], sources[preview].toString());
  assert.equal(state.builds[0]["assets/models.zip"], sources["assets/models.zip"].toString("base64"));
  assert.deepEqual(Object.keys(state.builds[0]).sort(), Object.keys(sources).sort());
});

test("an interrupted upload leaves the release unready", async () => {
  const { state, post } = registry({ beforeUpload: async (file) => {
    if (file === preview) throw new Error("upload timed out");
  } });
  await assert.rejects(publish(post), /upload timed out/);
  assert.equal(state.ready, false);
  assert.equal(state.builds.length, 0);
});

for (const [name, readBack] of [
  ["missing preview", (files) => { delete files[preview]; return files; }],
  ["changed preview", (files) => ({ ...files, [preview]: "corrupt image backup" })],
  ["unexpected file", (files) => ({ ...files, "unexpected.ts": "stale source" })],
]) {
  test(`read-back verification prevents a build with ${name}`, async () => {
    const { state, post } = registry({ readBack });
    await assert.rejects(publish(post), /Release remains unready/);
    assert.equal(state.ready, false);
    assert.equal(state.builds.length, 0);
  });
}

test("empty or oversized snapshots fail before creating a remote release", async () => {
  const post = () => assert.fail("No release should be created");
  await assert.rejects(publish(post, {}), /empty release/);
  await assert.rejects(publish(post, { "large.json": Buffer.alloc(3 * 1024 * 1024 + 1) }), /safe registry request size/);
});

test("version selection advances beyond both local and registry versions", () => {
  assert.equal(nextReleaseVersion("1.0.87", "1.0.89"), "1.0.90");
  assert.equal(nextReleaseVersion("1.0.100", "1.0.99"), "1.0.101");
  assert.throws(() => nextReleaseVersion("latest"), /Unsupported release version/);
});
