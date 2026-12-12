// Miragon Slidev validator config. See @miragon/slidev-validator.
// Severities: 'off' | 'warn' | 'error'. Rules marked [required] cannot be lowered
// below 'error' here — suppress them deliberately via an 'exceptions' entry instead.
export default {
  extends: ['@miragon/slidev-validator/recommended'],
  rules: {},
  overrides: [],
  exceptions: [],
}
