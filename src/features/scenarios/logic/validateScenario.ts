export const SCENARIO_NAME_MAX = 30;

// Returns an error message, or null when the name is valid.
// otherNames = the names of the other scenarios (leave out the one being edited).
export function validateScenarioName(
  name: string,
  otherNames: string[],
): string | null {
  const trimmed = name.trim();

  if (trimmed.length === 0) {
    return "Enter a name for the scenario.";
  }
  if (trimmed.length > SCENARIO_NAME_MAX) {
    return `Use ${SCENARIO_NAME_MAX} characters or fewer.`;
  }
  const alreadyUsed = otherNames.some(
    (other) => other.trim().toLowerCase() === trimmed.toLowerCase(),
  );
  if (alreadyUsed) {
    return "A scenario with this name already exists.";
  }
  return null;
}
