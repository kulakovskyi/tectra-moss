import { Pipe, PipeTransform, inject } from '@angular/core';
import { ApiErrorsService } from '../services/api-errors.service';

@Pipe({ name: 'mossErrorMessage', pure: false })
export class ErrorMessagePipe implements PipeTransform {
  private apiErrorsService = inject(ApiErrorsService);

  transform(error: unknown): string {
    return this.apiErrorsService.message(error);
  }
}
