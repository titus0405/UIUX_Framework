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
  jknNumber: string;
  name: string;
  maskedNik: string;
  fktp: string;
  status: "Aktif" | "Nonaktif" | "Mutasi";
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
  isModalOpen: boolean = false;
  showAlert: boolean = true;

  formNik: string = "";
  formName: string = "";
  formFktp: string = "";

  patients: Patient[] = [
    {
      id: "1",
      jknNumber: "0001234567890",
      name: "Prof. Dr. Sardjito",
      maskedNik: "317101******0001",
      fktp: "Klinik Pratama Sehat 1",
      status: "Aktif",
    },
    {
      id: "2",
      jknNumber: "0001987654321",
      name: "Nyi Ageng Serang",
      maskedNik: "320114******0008",
      fktp: "Puskesmas Kebayoran",
      status: "Aktif",
    },
    {
      id: "3",
      jknNumber: "0002135468792",
      name: "Tan Malaka",
      maskedNik: "357801******0004",
      fktp: "Klinik Medika Terpadu",
      status: "Mutasi",
    },
  ];

  get filteredPatients(): Patient[] {
    const q = this.searchQuery.toLowerCase();
    return this.patients.filter(
      (p) => p.name.toLowerCase().includes(q) || p.jknNumber.includes(q)
    );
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
      jknNumber: `000${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      name: this.formName,
      maskedNik: `${this.formNik.slice(0, 6)}******${this.formNik.slice(12)}`,
      fktp: this.formFktp || "Klinik Pratama BPJS",
      status: "Aktif",
    });

    this.closeModal();
    this.formNik = "";
    this.formName = "";
    this.formFktp = "";
  }
}
