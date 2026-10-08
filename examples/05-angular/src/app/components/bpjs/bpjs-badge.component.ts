import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "bpjs-badge",
  standalone: true,
  imports: [CommonModule],
  template: `
    <span [class]="badgeClasses">
      <ng-content></ng-content>
    </span>
  `,
})
export class BpjsBadgeComponent {
  @Input() variant: "success" | "warning" | "danger" | "outline" = "success";

  get badgeClasses(): string {
    return `bpjs-badge bpjs-badge--${this.variant}`;
  }
}
