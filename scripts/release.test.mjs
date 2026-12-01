import assert from "node:assert/strict";
import test from "node:test";
import { publishPackages } from "./release.mjs";

const framework = { name: "ludicord", version: "4.2.4", integrity: "sha512-framework" };
const creator = { name: "create-ludicord-app", version: "4.2.4", integrity: "sha512-creator" };
const record = (item) => ({ version: item.version, dist: { integrity: item.integrity } });

test("resumes a partial release and reconciles a published tarball after an npm error", async () => {
  const uploads = [];
  let propagationReads = 0;
  const lookup = async (name, version) => {
    if (name === framework.name) return record(framework);
    if (version === "latest") return { version: "4.2.3" };
    if (uploads.length > 0 && ++propagationReads === 2) return record(creator);
    return null;
  };
  const published = await publishPackages([framework, creator], lookup, async (item) => {
    uploads.push(item.name);
    throw new Error("Connection lost after npm accepted the upload");
  }, async () => {});

  assert.equal(published, true);
  assert.deepEqual(uploads, [creator.name]);
  assert.equal(propagationReads, 2);
});

test("preserves the npm error when the registry never confirms the upload", async () => {
  const failure = new Error("npm failed to publish");
  await assert.rejects(publishPackages([creator], async () => null, async () => {
    throw failure;
  }, async () => {}), (error) => error === failure);
});

test("does not publish when an existing version has different integrity", async () => {
  const upload = test.mock.fn();
  await assert.rejects(publishPackages([framework, creator], async () => record(creator), upload), /differs from the approved release tarball/);
  assert.equal(upload.mock.callCount(), 0);
});
