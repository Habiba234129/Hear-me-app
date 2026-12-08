import {
  LABEL_MAX,
  THRESHOLD_MAX,
  THRESHOLD_MIN,
  validateAlertProfile,
  validateLabel,
  validateThreshold,
} from './validateAlertProfile';

describe('validateLabel', () => {
  test('rejects an empty or too long label', () => {
    expect(validateLabel('   ', [])).toBe('Enter a label for the profile.');
    expect(validateLabel('This label is far too long to be used', [])).toBe(`Use ${LABEL_MAX} characters or fewer.`);
  });

  test('rejects a label another profile already uses', () => {
    expect(validateLabel('home', ['Home', 'Outside'])).toBe('A profile with this label already exists.');
  });

  test('accepts a new label', () => {
    expect(validateLabel('Work', ['Home'])).toBeNull();
  });
});

describe('validateThreshold', () => {
  test('rejects empty, decimal and text values', () => {
    expect(validateThreshold('')).toBe('Enter a threshold.');
    expect(validateThreshold('55.5')).toBe('Use a whole number, for example 60.');
    expect(validateThreshold('loud')).toBe('Use a whole number, for example 60.');
  });

  test('rejects values outside the allowed range', () => {
    const message = `Use a number from ${THRESHOLD_MIN} to ${THRESHOLD_MAX}.`;
    expect(validateThreshold(String(THRESHOLD_MIN - 1))).toBe(message);
    expect(validateThreshold(String(THRESHOLD_MAX + 1))).toBe(message);
  });

  test('accepts the edges of the range', () => {
    expect(validateThreshold(String(THRESHOLD_MIN))).toBeNull();
    expect(validateThreshold(String(THRESHOLD_MAX))).toBeNull();
  });
});

describe('validateAlertProfile', () => {
  test('returns every field error at once', () => {
    const errors = validateAlertProfile(
      { label: '', color: 'purple', vibration: 'buzz', soundPattern: 'spike', threshold: '5' },
      [],
    );
    expect(errors).toEqual({
      label: 'Enter a label for the profile.',
      threshold: `Use a number from ${THRESHOLD_MIN} to ${THRESHOLD_MAX}.`,
      color: 'Choose a flash colour.',
      vibration: 'Choose a vibration pattern.',
    });
  });

  test('returns no errors for a valid profile', () => {
    const errors = validateAlertProfile(
      { label: 'Work', color: 'leaf', vibration: 'long', soundPattern: 'continuous', threshold: '70' },
      ['Home'],
    );
    expect(errors).toEqual({});
  });
});
