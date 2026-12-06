import { MESSAGE_MAX_LENGTH, validateMessage } from "./validateMessage";

describe("validateMessage", () => {
  it("rejects an empty message", () => {
    expect(validateMessage("")).toBe("Type a message first.");
  });

  it("rejects a message that is too long", () => {
    expect(validateMessage("a".repeat(MESSAGE_MAX_LENGTH + 1))).toBe(
      `Keep it under ${MESSAGE_MAX_LENGTH} characters.`,
    );
  });

  it("accepts a normal message", () => {
    expect(validateMessage("Hello, I need help")).toBeNull();
  });
});
