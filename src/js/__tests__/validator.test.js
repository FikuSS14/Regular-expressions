import { Validator } from '../validator.js';

describe('Validator', () => {
  let validator;

  beforeEach(() => {
    validator = new Validator();
  });

  test.each([
    ['john_doe', true],
    ['user123name', true],
    ['Alice-123', true],
    ['a_b_c', true],
    ['User_Name-123', true],
  ])('should validate correct username: %s', (username, expected) => {
    expect(validator.validateUsername(username)).toBe(expected);
  });

  test.each([
    ['john doe', false],
    ['john@doe', false],
    ['john.doe', false],
    ['john*doe', false],
    ['john+doe', false],
  ])('should reject username with invalid characters: %s', (username, expected) => {
    expect(validator.validateUsername(username)).toBe(expected);
  });

  test.each([
    ['1john', false],
    ['_john', false],
    ['john_', false],
    ['-john', false],
    ['john-', false],
  ])('should reject username starting or ending with digit, _, -: %s', (username, expected) => {
    expect(validator.validateUsername(username)).toBe(expected);
  });

  test.each([
    ['user1234', false],
    ['user12345', false],
    ['1234user', false],
    ['user1234end', false],
  ])('should reject username with 4+ consecutive digits: %s', (username, expected) => {
    expect(validator.validateUsername(username)).toBe(expected);
  });

  test('should handle empty string and non-string input', () => {
    expect(() => validator.validateUsername(123)).toThrow('Username must be a string');
    expect(validator.validateUsername('')).toBe(false);
  });
});