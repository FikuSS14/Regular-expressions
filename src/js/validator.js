export class Validator {
  validateUsername(username) {
    if (typeof username !== 'string') {
      throw new Error('Username must be a string');
    }

    if (!/^[a-zA-Z][a-zA-Z0-9_-]*[a-zA-Z0-9]$/.test(username)) {
      return false;
    }

    if (/\d{4,}/.test(username)) {
      return false;
    }

    return true;
  }
}