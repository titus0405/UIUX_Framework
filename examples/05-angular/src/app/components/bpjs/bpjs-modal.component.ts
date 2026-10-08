import { Component, Input, Output, EventEmitter, HostListener } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "bpjs-modal",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="isOpen"
      class="bpjs-modal bpjs-modal--open"
      role="dialog"
      aria-modal="true"
    >
      <div class="bpjs-modal__overlay" (click)="close()"></div>
      <div class="bpjs-modal__dialog" [style.max-width]="maxWidth" style="width: 100%; z-index: 1001;">
        <div class="bpjs-modal__header">
          <h2 class="bpjs-heading-2" style="margin: 0;">{{ title }}</h2>
          <button
            type="button"
            class="bpjs-button bpjs-button--outline"
            style="padding: 0.25rem 0.5rem;"
            aria-label="Tutup Dialog"
            (click)="close()"
          >
            ✕
          </button>
        </div>
        <div class="bpjs-modal__body" style="padding: 1.25rem 0;">
          <ng-content></ng-content>
        </div>
        <div class="bpjs-modal__footer">
          <ng-content select="[modal-footer]"></ng-content>
        </div>
      </div>
    </div>
  `,
})
export class BpjsModalComponent {
  @Input() isOpen: boolean = false;
  @Input() title: string = "";
  @Input() maxWidth: string = "540px";
  @Output() onClose = new EventEmitter<void>();

  close(): void {
    this.isOpen = false;
    this.onClose.emit();
  }

  @HostListener("window:keydown", ["$event"])
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === "Escape" && this.isOpen) {
      this.close();
    }
  }
}
