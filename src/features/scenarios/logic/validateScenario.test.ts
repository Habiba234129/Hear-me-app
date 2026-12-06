import { SCENARIO_NAME_MAX, validateScenarioName } from "./validateScenario";

describe("validateScenarioName", () => {
  it("rejects an empty name", () => {
    expect(validateScenarioName("  ", [])).toBe(
      "Enter a name for the scenario.",
    );
  });

  it("rejects a name that is too long", () => {
    const tooLong = "a".repeat(SCENARIO_NAME_MAX + 1);
    expect(validateScenarioName(tooLong, [])).toBe(
      `Use ${SCENARIO_NAME_MAX} characters or fewer.`,
    );
  });

  it("rejects a name another scenario already uses", () => {
    expect(validateScenarioName("doctor", ["Doctor", "Restaurant"])).toBe(
      "A scenario with this name already exists.",
    );
  });

  it("accepts a valid new name", () => {
    expect(validateScenarioName("University", ["Doctor"])).toBeNull();
  });
});
