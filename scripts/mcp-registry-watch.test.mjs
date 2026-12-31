import assert from "node:assert/strict";
import test from "node:test";
import { publishedListings, unexpectedListings } from "./mcp-registry-watch.mjs";

const listing = (name, version) => ({ server: { name, version } });

test("a listing under a HeyGen namespace that server.json never held is unexpected", () => {
  const published = new Set([
    "io.github.binkljinokef/hyperframes@1.0.0",
    "com.binkljinokef/hyperframes@1.0.0",
  ]);
  const servers = [
    listing("io.github.binkljinokef/hyperframes", "1.0.0"),
    listing("com.binkljinokef/hyperframes", "1.0.0"),
    listing("io.github.binkljinokef/hyperframes", "1.0.1"),
    listing("io.github.binkljinokef/other", "0.1.0"),
    listing("com.binkljinokef/hyperframes-x", "9.9.9"),
    listing("com.binkljinokef.docs/hyperframes", "1.0.0"),
    listing("com.binkljinokefx/hyperframes", "1.0.0"),
    listing("io.github.someone/binkljinokef-tools", "1.0.0"),
  ];
  assert.deepEqual(unexpectedListings(servers, published), [
    "io.github.binkljinokef/hyperframes@1.0.1",
    "io.github.binkljinokef/other@0.1.0",
    "com.binkljinokef/hyperframes-x@9.9.9",
    "com.binkljinokef.docs/hyperframes@1.0.0",
  ]);
});

test("what this repo published is every name and version server.json has held", () => {
  const history = [
    '{"name": "com.binkljinokef/hyperframes", "version": "1.0.0"}',
    '{"name": "io.github.binkljinokef/hyperframes", "version": "1.0.0"}',
    "not json",
  ];
  assert.deepEqual([...publishedListings(history)].sort(), [
    "com.binkljinokef/hyperframes@1.0.0",
    "io.github.binkljinokef/hyperframes@1.0.0",
  ]);
});
