export const AUTH_MODES = {
  login: {
    title: 'Log in',
    busy: 'Logging in…',
    usernameLabel: 'Username or email',
    usernameLimit: 254,
    passwordAutoComplete: 'current-password',
    switchText: "Don't have an account?",
    switchLabel: 'Register',
    switchTo: 'register',
  },
  register: {
    title: 'Register',
    busy: 'Creating account…',
    usernameLabel: 'Username',
    usernameLimit: 30,
    usernameHint: '3 to 30 letters, numbers, dots or underscores',
    passwordAutoComplete: 'new-password',
    passwordHint: 'At least 8 characters, and not only numbers',
    switchText: 'Already have an account?',
    switchLabel: 'Log in',
    switchTo: 'login',
  },
}
