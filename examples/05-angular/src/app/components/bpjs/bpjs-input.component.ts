import { Component, Input, Output, EventEmitter, forwardRef } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from "@angular/forms";

@Component({
  selector: "bpjs-input",
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BpjsInputComponent),
      multi: true,
    },
  ],
  template: `
    <div style="display: flex; flex-direction: column; gap: 0.375rem;">
      <label *ngIf="label" [for]="inputId" class="bpjs-label">
        {{ label }} <span *ngIf="required" style="color: #e53e3e;">*</span>
      </label>
      <input
        [id]="inputId"
        [type]="type"
        [placeholder]="placeholder"
        [required]="required"
        [disabled]="disabled"
        [class]="inputClasses"
        [value]="value"
        (input)="onInputChange($event)"
      />
      <span *ngIf="helperText && !errorMessage" class="bpjs-text-caption" style="color: #64748b;">
        {{ helperText }}
      </span>
      <span *ngIf="errorMessage" class="bpjs-text-caption" style="color: #e53e3e; font-weight: 600;">
        {{ errorMessage }}
      </span>
    </div>
  `,
})
export class BpjsInputComponent implements ControlValueAccessor {
  @Input() label?: string;
  @Input() placeholder: string = "";
  @Input() type: string = "text";
  @Input() required: boolean = false;
  @Input() helperText?: string;
  @Input() errorMessage?: string;
  @Input() id?: string;

  value: string = "";
  disabled: boolean = false;

  get inputId(): string {
    return this.id || `bpjs-ng-input-${Math.random().toString(36).substring(2, 9)}`;
  }

  get inputClasses(): string {
    return `bpjs-input ${this.errorMessage ? "bpjs-input--error" : ""}`.trim();
  }

  onChange: any = () => {};
  onTouched: any = () => {};

  writeValue(val: any): void {
    this.value = val || "";
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInputChange(event: any): void {
    this.value = event.target.value;
    this.onChange(this.value);
    this.onTouched();
  }
}
