import { bpjsPuckConfig, type BpjsPuckData, type BpjsPuckProps } from "./puck-config";
import type {
  MjknContrastMode,
  MjknScenarioId,
  MobPersona,
} from "@/components/bpjs/mob-persona-data";

export interface FreeformNode {
  id: string;
  type: keyof BpjsPuckProps;
  props: Record<string, unknown>;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  locked?: boolean;
}

export interface FreeformCanvasState {
  canvasWidth: number;
  canvasHeight: number;
  preset: "desktop" | "mobile";
  nodes: FreeformNode[];
}

export const FREEFORM_STORAGE_KEY = "bpjs-freeform-canvas-v1";

/** Sensible default dimensions per BPJS component type for Desktop or Mobile */
export function getDefaultNodeSize(
  type: keyof BpjsPuckProps,
  canvasWidth = 1120,
  preset: "desktop" | "mobile" = canvasWidth <= 480 ? "mobile" : "desktop"
): { w: number; h: number } {
  const isMobile = preset === "mobile" || canvasWidth <= 480;
  const padX = isMobile ? 16 : 24;
  const fullW = Math.max(240, canvasWidth - padX * 2);

  if (isMobile) {
    switch (type) {
      case "AppBar":
        return { w: fullW, h: 104 };
      case "Banner":
        return { w: fullW, h: 96 };
      case "Breadcrumb":
        return { w: fullW, h: 48 };
      case "Divider":
        return { w: fullW, h: 28 };
      case "SectionHeading":
        return { w: fullW, h: 120 };
      case "Badge":
      case "Tooltip":
      case "IconButton":
        return { w: 168, h: 48 };
      case "Button":
      case "Link":
        return { w: fullW, h: 52 };
      case "ButtonGroup":
        return { w: fullW, h: 88 };
      case "Tabs":
      case "Pagination":
        return { w: fullW, h: 72 };
      case "Stepper":
        return { w: fullW, h: 92 };
      case "SearchField":
        return { w: fullW, h: 76 };
      case "StatCard":
        return { w: fullW, h: 128 };
      case "SmkiKpiStrip":
        return { w: fullW, h: 460 };
      case "AuditDistributionCard":
        return { w: fullW, h: 332 };
      case "BpjsMetric":
        return { w: fullW, h: 144 };
      case "BpjsBarChart":
        return { w: fullW, h: 336 };
      case "BpjsCodeInput":
        return { w: fullW, h: 132 };
      case "BpjsPasswordMeter":
        return { w: fullW, h: 112 };
      case "BpjsRadioCard":
        return { w: fullW, h: 210 };
      case "BpjsSegmented":
      case "BpjsPills":
      case "BpjsSnackbar":
        return { w: fullW, h: 64 };
      case "BpjsBottomSheet":
        return { w: fullW, h: 256 };
      case "BpjsDescriptionList":
        return { w: fullW, h: 248 };
      case "Card":
      case "ModalDialog":
      case "EmptyState":
        return { w: fullW, h: 196 };
      case "Table":
        return { w: fullW, h: 248 };
      case "TextField":
      case "Select":
      case "Combobox":
      case "DatePicker":
      case "DateTimePicker":
      case "TimePicker":
      case "Checkbox":
      case "Switch":
        return { w: fullW, h: 96 };
      case "Textarea":
      case "FileUpload":
      case "RadioGroup":
      case "MultiSelect":
      case "DatePickerRange":
        return { w: fullW, h: 140 };
      case "Alert":
      case "Toast":
      case "ValidationMessage":
      case "ProgressBar":
        return { w: fullW, h: 108 };
      case "Accordion":
      case "Timeline":
      case "List":
        return { w: fullW, h: 224 };
      case "SidebarMenu":
      case "Drawer":
        return { w: fullW, h: 260 };
      case "MjknHeader":
        return { w: fullW, h: 156 };
      case "MjknBanner":
        return { w: fullW, h: 80 };
      case "MjknMenuGrid":
        return { w: fullW, h: 332 };
      case "MjknMediaSection":
        return { w: fullW, h: 112 };
      case "MjknHealthCard":
        return { w: fullW, h: 108 };
      case "MjknTicketCard":
        return { w: fullW, h: 288 };
      case "MjknInvoiceCard":
        return { w: fullW, h: 112 };
      case "MjknWelcomeSplash":
        return { w: fullW, h: 560 };
      case "MjknPermissionCard":
        return { w: fullW, h: 460 };
      case "MjknOnboardingSlide":
        return { w: fullW, h: 360 };
      case "MjknAuthWelcome":
        return { w: fullW, h: 320 };
      case "MjknMenuCustomizer":
        return { w: fullW, h: 540 };
      case "MjknNewsFeed":
        return { w: fullW, h: 360 };
      case "MjknCaptchaField":
        return { w: fullW, h: 168 };
      case "MjknSecurityWatermark":
        return { w: fullW, h: 156 };
      case "MjknDateChoiceTile":
        return { w: fullW, h: 112 };
      case "MjknSymptomChips":
        return { w: fullW, h: 120 };
      case "MjknLoginForm":
        return { w: fullW, h: 452 };
      case "MjknReferralCard":
        return { w: fullW, h: 416 };
      case "MjknQueueBookingForm":
        return { w: fullW, h: 590 };
      case "MjknMultiQueueSheet":
        return { w: fullW, h: 332 };
      case "MjknVisitReminderSheet":
        return { w: fullW, h: 292 };
      case "MjknFamilyBillingCard":
        return { w: fullW, h: 512 };
      case "MjknBottomNav":
        return { w: fullW, h: 68 };
      default:
        return { w: fullW, h: 124 };
    }
  }

  switch (type) {
    case "AppBar":
    case "Banner":
      return { w: fullW, h: 78 };
    case "Breadcrumb":
    case "Divider":
      return { w: Math.min(fullW, 640), h: 48 };
    case "SectionHeading":
      return { w: Math.min(fullW, 720), h: 110 };
    case "Button":
    case "IconButton":
    case "Link":
    case "Badge":
    case "Tooltip":
      return { w: 220, h: 56 };
    case "ButtonGroup":
    case "Tabs":
    case "Pagination":
      return { w: 420, h: 64 };
    case "Stepper":
    case "SearchField":
      return { w: Math.min(fullW, 640), h: 76 };
    case "StatCard":
      return { w: Math.min(340, fullW), h: 148 };
    case "SmkiKpiStrip":
      return { w: fullW, h: 144 };
    case "AuditDistributionCard":
      return { w: Math.min(528, fullW), h: 336 };
    case "BpjsMetric":
      return { w: Math.min(340, fullW), h: 148 };
    case "BpjsBarChart":
      return { w: Math.min(528, fullW), h: 336 };
    case "BpjsCodeInput":
      return { w: Math.min(440, fullW), h: 132 };
    case "BpjsPasswordMeter":
      return { w: Math.min(440, fullW), h: 108 };
    case "BpjsRadioCard":
      return { w: Math.min(680, fullW), h: 148 };
    case "BpjsSegmented":
    case "BpjsPills":
      return { w: Math.min(460, fullW), h: 64 };
    case "BpjsSnackbar":
      return { w: Math.min(560, fullW), h: 68 };
    case "BpjsBottomSheet":
      return { w: Math.min(480, fullW), h: 256 };
    case "BpjsDescriptionList":
      return { w: Math.min(640, fullW), h: 232 };
    case "BpjsLozenge":
      return { w: 200, h: 44 };
    case "BpjsInlineEdit":
      return { w: Math.min(520, fullW), h: 112 };
    case "BpjsStack":
      return { w: Math.min(720, fullW), h: 140 };
    case "Card":
    case "ModalDialog":
    case "EmptyState":
      return { w: Math.min(480, fullW), h: 220 };
    case "Table":
      return { w: fullW, h: 280 };
    case "TextField":
    case "Select":
    case "Combobox":
    case "DatePicker":
    case "DateTimePicker":
    case "TimePicker":
    case "Checkbox":
    case "Switch":
      return { w: Math.min(380, fullW), h: 98 };
    case "Textarea":
    case "FileUpload":
    case "RadioGroup":
    case "MultiSelect":
    case "DatePickerRange":
      return { w: Math.min(420, fullW), h: 138 };
    case "Alert":
    case "Toast":
    case "ValidationMessage":
    case "ProgressBar":
      return { w: Math.min(540, fullW), h: 96 };
    case "Accordion":
    case "Timeline":
    case "List":
      return { w: Math.min(520, fullW), h: 220 };
    case "SidebarMenu":
    case "Drawer":
      return { w: 280, h: 360 };
    case "FormLayout":
    case "Container":
    case "Grid2Col":
      return { w: fullW, h: 240 };
    case "MjknHeader":
      return { w: Math.min(420, fullW), h: 168 };
    case "MjknBanner":
      return { w: Math.min(420, fullW), h: 88 };
    case "MjknMenuGrid":
      return { w: Math.min(420, fullW), h: 364 };
    case "MjknMediaSection":
      return { w: Math.min(420, fullW), h: 130 };
    case "MjknHealthCard":
      return { w: Math.min(420, fullW), h: 112 };
    case "MjknTicketCard":
      return { w: Math.min(420, fullW), h: 292 };
    case "MjknInvoiceCard":
      return { w: Math.min(420, fullW), h: 116 };
    case "MjknWelcomeSplash":
      return { w: Math.min(390, fullW), h: 560 };
    case "MjknPermissionCard":
      return { w: Math.min(400, fullW), h: 480 };
    case "MjknOnboardingSlide":
      return { w: Math.min(400, fullW), h: 360 };
    case "MjknAuthWelcome":
      return { w: Math.min(400, fullW), h: 320 };
    case "MjknMenuCustomizer":
      return { w: Math.min(400, fullW), h: 560 };
    case "MjknNewsFeed":
      return { w: Math.min(420, fullW), h: 380 };
    case "MjknCaptchaField":
      return { w: Math.min(390, fullW), h: 172 };
    case "MjknSecurityWatermark":
      return { w: Math.min(400, fullW), h: 160 };
    case "MjknDateChoiceTile":
      return { w: Math.min(400, fullW), h: 116 };
    case "MjknSymptomChips":
      return { w: Math.min(400, fullW), h: 124 };
    case "MjknLoginForm":
      return { w: Math.min(400, fullW), h: 460 };
    case "MjknReferralCard":
      return { w: Math.min(400, fullW), h: 420 };
    case "MjknQueueBookingForm":
      return { w: Math.min(400, fullW), h: 600 };
    case "MjknMultiQueueSheet":
      return { w: Math.min(400, fullW), h: 340 };
    case "MjknVisitReminderSheet":
      return { w: Math.min(400, fullW), h: 300 };
    case "MjknFamilyBillingCard":
      return { w: Math.min(420, fullW), h: 520 };
    case "MjknBottomNav":
      return { w: Math.min(420, fullW), h: 72 };
    default:
      return { w: Math.min(360, fullW), h: 120 };
  }
}

/**
 * Docks MjknBottomNav flush to the bottom edge (x=0, full width 390px) in Mobile mode
 * and computes a tight canvasHeight so no awkward blank gap appears below the bottom bar.
 */
export function finalizeFreeformMobileLayout(
  nodes: FreeformNode[],
  canvasWidth: number,
  preset: "desktop" | "mobile"
): { nodes: FreeformNode[]; canvasHeight: number } {
  const isMobile = preset === "mobile" || canvasWidth <= 480;
  if (!isMobile) {
    const maxBottom = nodes.reduce((m, n) => Math.max(m, n.y + n.h + 64), 900);
    return { nodes, canvasHeight: maxBottom };
  }

  const navNodes = nodes.filter((n) => n.type === "MjknBottomNav");
  if (navNodes.length === 0) {
    const maxBottom = nodes.reduce((m, n) => Math.max(m, n.y + n.h + 32), 740);
    return { nodes, canvasHeight: maxBottom };
  }

  const bodyNodes = nodes.filter((n) => n.type !== "MjknBottomNav");
  const navH = 68;
  const contentBottom = bodyNodes.reduce((m, n) => Math.max(m, n.y + n.h), 16);
  const canvasHeight = Math.max(720, contentBottom + 16 + navH);
  const maxZ = nodes.reduce((m, n) => Math.max(m, n.z), 0);

  const finalized = nodes.map((n) =>
    n.type === "MjknBottomNav"
      ? {
          ...n,
          x: 0,
          y: canvasHeight - navH,
          w: canvasWidth,
          h: navH,
          z: maxZ + 1,
        }
      : n
  );

  return { nodes: finalized, canvasHeight };
}

/**
 * Automatically reflows all Freeform nodes (positions X/Y and sizes W/H)
 * to cleanly fit Desktop (1120px) or Mobile (390px) without overflow or overlapping.
 */
export function reflowFreeformNodes(
  nodes: FreeformNode[],
  preset: "desktop" | "mobile"
): { canvasWidth: number; canvasHeight: number; nodes: FreeformNode[] } {
  const isMobile = preset === "mobile";
  const canvasWidth = isMobile ? 390 : 1120;
  const paddingX = isMobile ? 16 : 24;
  const gapX = isMobile ? 8 : 16;
  const gapY = isMobile ? 12 : 16;

  // Preserve visual reading order (top-to-bottom, left-to-right), keeping MjknBottomNav last
  const ordered = nodes.slice().sort((a, b) => {
    if (isMobile) {
      if (a.type === "MjknBottomNav" && b.type !== "MjknBottomNav") return 1;
      if (b.type === "MjknBottomNav" && a.type !== "MjknBottomNav") return -1;
    }
    const rowA = Math.round(a.y / 36);
    const rowB = Math.round(b.y / 36);
    if (rowA !== rowB) return rowA - rowB;
    return a.x - b.x;
  });

  let curX = paddingX;
  let curY = isMobile ? 16 : 24;
  let rowMaxH = 0;

  const reflowed = ordered.map((node, idx) => {
    const def = getDefaultNodeSize(node.type, canvasWidth, preset);

    if (curX + def.w > canvasWidth - paddingX && curX > paddingX) {
      curX = paddingX;
      curY += rowMaxH + gapY;
      rowMaxH = 0;
    }

    const updated: FreeformNode = {
      ...node,
      x: curX,
      y: curY,
      w: def.w,
      h: def.h,
      z: idx + 1,
    };

    curX += def.w + gapX;
    rowMaxH = Math.max(rowMaxH, def.h);
    return updated;
  });

  const finalized = finalizeFreeformMobileLayout(reflowed, canvasWidth, preset);

  return {
    canvasWidth,
    canvasHeight: finalized.canvasHeight,
    nodes: finalized.nodes,
  };
}

/** Convert existing Puck block layout into positioned Freeform nodes */
export function convertPuckDataToFreeform(
  data: BpjsPuckData,
  canvasWidth = 1120,
  preset: "desktop" | "mobile" = canvasWidth <= 480 ? "mobile" : "desktop"
): FreeformNode[] {
  const flatItems: { type: keyof BpjsPuckProps; props: Record<string, unknown> }[] = [];
  const rawContent = (data.content || []) as {
    type: keyof BpjsPuckProps;
    props: Record<string, unknown>;
  }[];
  const rawZones = (data.zones || {}) as Record<
    string,
    { type: keyof BpjsPuckProps; props: Record<string, unknown> }[]
  >;

  const pushRecursive = (item: {
    type: keyof BpjsPuckProps;
    props: Record<string, unknown>;
  }) => {
    if (!bpjsPuckConfig.components[item.type]) return;
    // Unwrap pure layout containers into their children if they have children
    const id = item.props?.id;
    const childKeys = id
      ? [
          `${String(id)}:container-content`,
          `${String(id)}:col-left`,
          `${String(id)}:col-right`,
          `${String(id)}:card-body`,
          `${String(id)}:form-fields`,
        ].filter((k) => Array.isArray(rawZones[k]) && rawZones[k].length > 0)
      : [];

    if (
      (item.type === "Container" || item.type === "Grid2Col" || item.type === "FormLayout") &&
      childKeys.length > 0
    ) {
      for (const key of childKeys) {
        for (const child of rawZones[key]) {
          pushRecursive(child);
        }
      }
      return;
    }

    flatItems.push(item);
    for (const key of childKeys) {
      for (const child of rawZones[key]) {
        pushRecursive(child);
      }
    }
  };

  for (const item of rawContent) {
    pushRecursive(item);
  }

  // Place items neatly in a flow layout with auto-wrapping columns for small cards/fields
  const isMobile = preset === "mobile" || canvasWidth <= 480;
  const paddingX = isMobile ? 16 : 24;
  const gap = isMobile ? 12 : 16;
  let curX = paddingX;
  let curY = isMobile ? 16 : 24;
  let rowMaxH = 0;

  return flatItems.map((item, idx) => {
    const def = getDefaultNodeSize(item.type, canvasWidth, preset);
    if (curX + def.w > canvasWidth - paddingX && curX > paddingX) {
      curX = paddingX;
      curY += rowMaxH + gap;
      rowMaxH = 0;
    }

    const node: FreeformNode = {
      id: `ff-${String(item.props?.id || item.type)}-${idx + 1}`,
      type: item.type,
      props: { ...(item.props || {}) },
      x: curX,
      y: curY,
      w: def.w,
      h: def.h,
      z: idx + 1,
    };

    curX += def.w + gap;
    rowMaxH = Math.max(rowMaxH, def.h);
    return node;
  });
}

export function loadFreeformCanvas(): FreeformCanvasState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(FREEFORM_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as FreeformCanvasState;
    if (Array.isArray(parsed?.nodes)) return parsed;
  } catch {
    // ignore invalid json
  }
  return null;
}

export function saveFreeformCanvas(state: FreeformCanvasState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(FREEFORM_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

/**
 * Builds Puck block data reflecting the active MobPersona + MJKN Scenario + Contrast + LargeFont
 * so it can be edited directly in Block mode or Freeform Mobile (390px) mode.
 */
export function buildMobPersonaPuckData(
  persona: MobPersona,
  scenarioId: MjknScenarioId,
  contrastMode: MjknContrastMode,
  largeFont: boolean,
  selectedServiceNames?: string[],
  activeRoute?: string
): BpjsPuckData {
  const sim = persona.sim;
  // Always default Kanvas Bebas screen contrast to bright Light mode (never dark unless changed in Inspector)
  const effectiveContrast: MjknContrastMode =
    contrastMode === "dark" ? "light" : contrastMode;
  const menuNames =
    selectedServiceNames && selectedServiceNames.length >= 3
      ? selectedServiceNames
      : [
          "Antrean Faskes",
          "Info Riwayat Pelayanan",
          "Info Iuran",
          "Ubah Data",
          "Tambah Peserta",
          "Info Peserta",
        ];

  const content: { type: keyof BpjsPuckProps; props: Record<string, unknown> }[] = [];

  if (activeRoute === "ticket") {
    content.push(
      {
        type: "MjknHeader",
        props: {
          id: `mjkn-hdr-${persona.id}`,
          greeting: "Selamat pagi",
          userName: sim.shortName,
          badgeText: `${sim.points} poin`,
          contrast: effectiveContrast,
          largeFont,
        },
      },
      {
        type: "MjknTicketCard",
        props: {
          id: `mjkn-tkt-${scenarioId}`,
          poliName: sim.poliName,
          faskesName: sim.fkrtlName,
          doctorName: sim.doctorName,
          queueNumber: sim.queueNumber,
          bookingCode: sim.bookingCode,
          remainingQueue: sim.remainingQueue,
          waitEstimate: sim.waitEstimate,
        },
      },
      {
        type: "MjknBottomNav",
        props: {
          id: `mjkn-bnav-${scenarioId}`,
          tab1: "Beranda",
          tab2: "Layanan",
          tab3: "Notifikasi",
          tab4: "Profil",
          activeTab: "1",
        },
      }
    );
    return {
      root: { props: { deviceMode: "mobile" } },
      content: content as unknown as BpjsPuckData["content"],
    };
  }

  if (activeRoute === "invoice") {
    content.push({
      type: "MjknHeader",
      props: {
        id: `mjkn-hdr-${persona.id}`,
        greeting: "Selamat pagi",
        userName: sim.shortName,
        badgeText: `${sim.points} poin`,
        contrast: effectiveContrast,
        largeFont,
      },
    });
    sim.invoices.slice(0, 3).forEach((inv, idx) => {
      content.push({
        type: "MjknInvoiceCard",
        props: {
          id: `mjkn-inv-${idx + 1}`,
          memberName: inv.name,
          period: inv.period,
          amount: inv.amount,
          status: inv.overdue ? "menunggak" : "lunas",
          ctaLabel: "Detail",
        },
      });
    });
    content.push({
      type: "MjknBottomNav",
      props: {
        id: `mjkn-bnav-${scenarioId}`,
        tab1: "Beranda",
        tab2: "Layanan",
        tab3: "Notifikasi",
        tab4: "Profil",
        activeTab: "1",
      },
    });
    return {
      root: { props: { deviceMode: "mobile" } },
      content: content as unknown as BpjsPuckData["content"],
    };
  }

  // Exact MobPersona Beranda screen structure (Header + Scenario InfoPadCard + QuickAccessService with Aktivitas Anda + Media dan Informasi + AppBottomMenu)
  content.push({
    type: "MjknHeader",
    props: {
      id: `mjkn-hdr-${persona.id}`,
      greeting: "Selamat pagi",
      userName: sim.shortName,
      badgeText: `${sim.points} poin`,
      contrast: effectiveContrast,
      largeFont,
    },
  });

  if (scenarioId === 3) {
    content.push({
      type: "MjknBanner",
      props: {
        id: "mjkn-banner-s3",
        bannerType: "rujukanAktif",
        badgeLabel: "Rujukan Aktif",
        title: "Anda memiliki rujukan aktif",
        subtitle: `${sim.poliName} — ${sim.fkrtlName}`,
        ctaLabel: "Buat antrean sekarang",
      },
    });
  } else if (scenarioId === 4) {
    content.push({
      type: "MjknBanner",
      props: {
        id: "mjkn-banner-s4",
        bannerType: "antreanAktif",
        badgeLabel: "Antrean Aktif",
        title: "Anda memiliki antrean aktif",
        subtitle: `${sim.familyQueues.length} antrean keluarga aktif`,
        ctaLabel: "Lihat antrean",
      },
    });
  } else if (scenarioId === 5) {
    content.push({
      type: "MjknBanner",
      props: {
        id: "mjkn-banner-s5",
        bannerType: "tunggakanIuran",
        badgeLabel: "Tunggakan Iuran",
        title: "Anda memiliki tunggakan iuran",
        subtitle: "Program REHAB tersedia untuk cicilan bertahap",
        ctaLabel: "Bayar sekarang",
      },
    });
  } else if (scenarioId === 6) {
    content.push({
      type: "MjknBanner",
      props: {
        id: "mjkn-banner-s6",
        bannerType: "jadwalKunjungan",
        badgeLabel: "Jadwal Kunjungan",
        title: "Jadwal kunjungan Anda segera tiba",
        subtitle: `${sim.poliName} • ${sim.visitDate}`,
        ctaLabel: "Lihat jadwal",
      },
    });
  }

  content.push(
    {
      type: "MjknMenuGrid",
      props: {
        id: `mjkn-menu-${scenarioId}`,
        sectionTitle: "Menu Pilihan Anda",
        item1: menuNames[0] || "Antrean Faskes",
        item2: menuNames[1] || "Info Riwayat Pelayanan",
        item3: menuNames[2] || "Info Iuran",
        item4: menuNames[3] || "",
        item5: menuNames[4] || "",
        item6: menuNames[5] || "",
        showCustomizeBtn: true,
        showActivity: true,
        calories: sim.calories,
        steps: sim.steps,
        heartRate: sim.heartRate,
        largeFont,
      },
    },
    {
      type: "MjknMediaSection",
      props: {
        id: `mjkn-media-${scenarioId}`,
        sectionTitle: "Media dan Informasi",
        actionLink: "Pilih Skenario",
        badge1: "Edukasi JKN",
        title1: "Cek Skrining Riwayat Kesehatan Tahunan",
        badge2: "Program REHAB",
        title2: "Cicilan Tunggakan Iuran Lebih Ringan",
      },
    },
    {
      type: "MjknBottomNav",
      props: {
        id: `mjkn-bnav-${scenarioId}`,
        tab1: "Beranda",
        tab2: "Layanan",
        tab3: "Notifikasi",
        tab4: "Profil",
        activeTab: "1",
      },
    }
  );

  return {
    root: { props: { deviceMode: "mobile" } },
    content: content as unknown as BpjsPuckData["content"],
  };
}

/** Converts active MobPersona configuration directly into a Mobile 390px Freeform Canvas state */
export function buildFreeformStateFromMobPersona(
  persona: MobPersona,
  scenarioId: MjknScenarioId,
  contrastMode: MjknContrastMode,
  largeFont: boolean,
  selectedServiceNames?: string[],
  activeRoute?: string
): { data: BpjsPuckData; freeform: FreeformCanvasState } {
  const data = buildMobPersonaPuckData(
    persona,
    scenarioId,
    contrastMode,
    largeFont,
    selectedServiceNames,
    activeRoute
  );
  const rawNodes = convertPuckDataToFreeform(data, 390, "mobile");
  const { nodes, canvasHeight } = finalizeFreeformMobileLayout(rawNodes, 390, "mobile");
  return {
    data,
    freeform: {
      canvasWidth: 390,
      canvasHeight,
      preset: "mobile",
      nodes,
    },
  };
}
