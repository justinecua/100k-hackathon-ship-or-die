const USERNAME_PATTERN = /^[A-Za-z0-9_.]{3,30}$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateAccount(mode, { username, email, password }) {
  if (mode === 'login') {
    return username.trim() && password ? null : 'Enter your username or email and password'
  }
  if (!USERNAME_PATTERN.test(username.trim())) {
    return 'Username must be 3 to 30 letters, numbers, dots or underscores'
  }
  if (!EMAIL_PATTERN.test(email.trim())) return 'Enter a valid email address'
  if (password.length < 8) return 'Password must be at least 8 characters'
  if (/^\d+$/.test(password)) return "Password can't be only numbers"
  return null
}
