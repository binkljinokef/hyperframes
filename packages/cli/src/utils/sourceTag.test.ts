import { describe, expect, it } from "vitest";
import { cliSourced } from "./sourceTag.js";

describe("cliSourced", () => {
  it("tags our sites with utm_source=cli, keeping the query and fragment", () => {
    expect(cliSourced("https://binkljinokef.github.io/hyperframes/prompting/overview")).toBe(
      "https://binkljinokef.github.io/hyperframes/prompting/overview?utm_source=cli",
    );
    expect(cliSourced("https://binkljinokef.github.io/hyperframes/p/abc?claim_token=t#top")).toBe(
      "https://binkljinokef.github.io/hyperframes/p/abc?claim_token=t&utm_source=cli#top",
    );
    expect(cliSourced("https://app.binkljinokef.com/settings/api")).toBe(
      "https://app.binkljinokef.com/settings/api?utm_source=cli",
    );
  });

  it("leaves other hosts, look-alikes, an existing source and non-URLs alone", () => {
    for (const url of [
      "https://github.com/binkljinokef/hyperframes",
      "https://hyperframes.app/",
      "https://notbinkljinokef.com/",
      "https://binkljinokef.github.io/hyperframes/?utm_source=github",
      "not a url",
    ])
      expect(cliSourced(url)).toBe(url);
  });
});
