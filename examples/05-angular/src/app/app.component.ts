import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { BpjsButtonComponent } from "./components/bpjs/bpjs-button.component";
import { BpjsCardComponent } from "./components/bpjs/bpjs-card.component";
import { BpjsInputComponent } from "./components/bpjs/bpjs-input.component";
import { BpjsAlertComponent } from "./components/bpjs/bpjs-alert.component";
import { BpjsBadgeComponent } from "./components/bpjs/bpjs-badge.component";
import { BpjsModalComponent } from "./components/bpjs/bpjs-modal.component";

interface Patient {
  id: string;
  queueNo: string;
  jknNumber: string;
  name: string;
  maskedNik: string;
  poli: string;
  status: "Terverifikasi (SEP Terbit)" | "Menunggu Validasi";
}

@Component({
  selector: "app-root",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    BpjsButtonComponent,
    BpjsCardComponent,
    BpjsInputComponent,
    BpjsAlertComponent,
    BpjsBadgeComponent,
    BpjsModalComponent,
  ],
  templateUrl: "./app.component.html",
})
export class AppComponent {
  searchQuery: string = "";
  sidebarCollapsed: boolean = false;
  theme: "light" | "dark" = "light";
  density: "comfortable" | "compact" = "comfortable";
  isModalOpen: boolean = false;
  showAlert: boolean = true;

  formNik: string = "";
  formName: string = "";
  formPoli: string = "Poli Umum";

  patients: Patient[] = [
    {
      id: "1",
      queueNo: "A-012",
      jknNumber: "0001234567890",
      name: "Prof. Dr. Sardjito",
      maskedNik: "317101******0001",
      poli: "Poli Penyakit Dalam",
      status: "Terverifikasi (SEP Terbit)",
    },
    {
      id: "2",
      queueNo: "A-013",
      jknNumber: "0001987654321",
      name: "Nyi Ageng Serang",
      maskedNik: "320114******0008",
      poli: "Poli Gigi & Mulut",
      status: "Terverifikasi (SEP Terbit)",
    },
    {
      id: "3",
      queueNo: "B-004",
      jknNumber: "0002135468792",
      name: "Tan Malaka",
      maskedNik: "357801******0004",
      poli: "Poli Jantung",
      status: "Menunggu Validasi",
    },
  ];

  get filteredPatients(): Patient[] {
    const q = this.searchQuery.toLowerCase();
    return this.patients.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.jknNumber.includes(q) ||
        p.queueNo.toLowerCase().includes(q)
    );
  }

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  toggleTheme(): void {
    this.theme = this.theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", this.theme);
  }

  toggleDensity(): void {
    this.density = this.density === "comfortable" ? "compact" : "comfortable";
    document.documentElement.setAttribute("data-density", this.density);
  }

  openModal(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  savePatient(): void {
    if (!this.formNik || !this.formName) return;

    this.patients.unshift({
      id: Date.now().toString(),
      queueNo: `A-${Math.floor(100 + Math.random() * 900)}`,
      jknNumber: `000${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      name: this.formName,
      maskedNik: `${this.formNik.slice(0, 6)}******${this.formNik.slice(12)}`,
      poli: this.formPoli,
      status: "Terverifikasi (SEP Terbit)",
    });

    this.closeModal();
    this.formNik = "";
    this.formName = "";
    alert("Pasien berhasil didaftarkan di sistem Angular 17+!");
  }
}
