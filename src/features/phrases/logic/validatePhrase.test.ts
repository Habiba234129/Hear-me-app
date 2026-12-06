import { PHRASE_MAX_LENGTH, validatePhraseText } from "./validatePhrase";

describe("validatePhraseText", () => {
  it("rejects an empty phrase", () => {
    expect(validatePhraseText("   ", [])).toBe("Enter a phrase.");
  });

  it("rejects a phrase that is too long", () => {
    const tooLong = "a".repeat(PHRASE_MAX_LENGTH + 1);
    expect(validatePhraseText(tooLong, [])).toBe(
      `Use ${PHRASE_MAX_LENGTH} characters or fewer.`,
    );
  });

  it("rejects a duplicate, ignoring case and spaces", () => {
    expect(validatePhraseText("  Thank you ", ["thank you"])).toBe(
      "This phrase already exists in this scenario.",
    );
  });

  it("accepts a valid new phrase", () => {
    expect(validatePhraseText("Where is the exit?", ["Thank you"])).toBeNull();
  });
});
