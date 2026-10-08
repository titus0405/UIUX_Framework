import { Component, Input, Output, EventEmitter } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "bpjs-button",
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [type]="type"
      [class]="buttonClasses"
      [disabled]="disabled"
      (click)="onClick.emit($event)"
    >
      <ng-content></ng-content>
    </button>
  `,
})
export class BpjsButtonComponent {
  @Input() variant: "primary" | "secondary" | "outline" | "danger" = "primary";
  @Input() size: "sm" | "md" | "lg" = "md";
  @Input() type: "button" | "submit" | "reset" = "button";
  @Input() disabled: boolean = false;
  @Output() onClick = new EventEmitter<MouseEvent>();

  get buttonClasses(): string {
    const vClass = this.variant !== "primary" ? `bpjs-button--${this.variant}` : "";
    const sClass = this.size !== "md" ? `bpjs-button--${this.size}` : "";
    return `bpjs-button ${vClass} ${sClass}`.trim();
  }
}
