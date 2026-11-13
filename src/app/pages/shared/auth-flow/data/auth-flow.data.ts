import { TxValidators } from '@tectra-ng/utils/validators';

export const AUTH_PASSWORD_VALIDATOR = TxValidators.strongPassword({
  minLength: 8,
  upper: true,
  lower: true,
  digit: true,
  symbol: false,
});
