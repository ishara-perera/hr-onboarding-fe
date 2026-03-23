import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function futureDateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (!value) return null; // If empty, let 'required' validator handle it

    const inputDate = new Date(value);
    const today = new Date();
    // Reset hours to compare only the calendar date
    today.setHours(0, 0, 0, 0);

    return inputDate < today ? { pastDate: true } : null;
  };
}
