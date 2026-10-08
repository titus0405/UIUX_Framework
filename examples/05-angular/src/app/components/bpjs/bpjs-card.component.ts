import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "bpjs-card",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bpjs-card">
      <div *ngIf="title || subtitle" style="margin-bottom: 1rem;">
        <h3 *ngIf="title" class="bpjs-heading-3" style="margin: 0 0 0.25rem 0;">{{ title }}</h3>
        <p *ngIf="subtitle" class="bpjs-text-body" style="color: #64748b; margin: 0;">{{ subtitle }}</p>
      </div>
      <ng-content></ng-content>
    </div>
  `,
})
export class BpjsCardComponent {
  @Input() title?: string;
  @Input() subtitle?: string;
}
