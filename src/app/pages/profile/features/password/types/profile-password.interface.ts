import { FormControl } from '@angular/forms';
import { TxPillTone } from '@tectra-ng/ui/pill';

export interface ProfilePasswordControls {
  currentPassword: FormControl<string>;
  newPassword: FormControl<string>;
  confirmPassword: FormControl<string>;
}

export interface PasswordRule {
  key: string;
  ok: boolean;
}

export interface PasswordStrength {
  score: number;
  key: string;
  tone: TxPillTone;
}
