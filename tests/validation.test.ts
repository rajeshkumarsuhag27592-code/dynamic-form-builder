import { validateField } from '../utils/validation';

describe('Validation Logic', () => {
  it('should validate required fields', () => {
    const field = { required: true, value: '' };
    const result = validateField(field);
    expect(result).toEqual({ valid: false, message: 'This field is required.' });
  });

  it('should validate minimum length', () => {
    const field = { minLength: 5, value: 'test' };
    const result = validateField(field);
    expect(result).toEqual({ valid: false, message: 'Minimum length is 5.' });
  });

  it('should validate maximum length', () => {
    const field = { maxLength: 5, value: 'testing' };
    const result = validateField(field);
    expect(result).toEqual({ valid: false, message: 'Maximum length is 5.' });
  });

  it('should validate number range', () => {
    const field = { min: 1, max: 10, value: 11 };
    const result = validateField(field);
    expect(result).toEqual({ valid: false, message: 'Value must be between 1 and 10.' });
  });

  it('should validate select options', () => {
    const field = { options: ['option1', 'option2'], value: 'option3' };
    const result = validateField(field);
    expect(result).toEqual({ valid: false, message: 'Invalid selection.' });
  });

  it('should validate valid input', () => {
    const field = { required: true, value: 'valid input' };
    const result = validateField(field);
    expect(result).toEqual({ valid: true, message: '' });
  });
});