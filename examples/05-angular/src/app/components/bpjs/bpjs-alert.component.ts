import { Component, Input, Output, EventEmitter } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "bpjs-alert",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="alertClasses" role="alert">
      <div style="flex: 1;">
        <strong *ngIf="title" style="display: block; margin-bottom: 0.25rem;">{{ title }}</strong>
        <div><ng-content></ng-content></div>
      </div>
      <button
        *ngIf="dismissible"
        type="button"
        aria-label="Tutup notifikasi"
        style="background: transparent; border: none; cursor: pointer; font-weight: bold; font-size: 1rem; padding: 0 0.5rem;"
        (click)="onClose.emit()"
      >
        ✕
      </button>
    </div>
  `,
})
export class BpjsAlertComponent {
  @Input() type: "info" | "success" | "warning" | "danger" = "info";
  @Input() title?: string;
  @Input() dismissible: boolean = false;
  @Output() onClose = new EventEmitter<void>();

  get alertClasses(): string {
    return `bpjs-alert bpjs-alert--${this.type}`;
  }
}
