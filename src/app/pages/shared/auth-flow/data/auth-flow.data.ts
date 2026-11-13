import { TxValidators } from '@tectra-ng/utils/validators';

export const AUTH_PASSWORD_MIN_LENGTH = 8;

export const AUTH_PASSWORD_VALIDATOR = TxValidators.strongPassword({
  minLength: AUTH_PASSWORD_MIN_LENGTH,
  upper: true,
  lower: true,
  digit: true,
  symbol: false,
});
