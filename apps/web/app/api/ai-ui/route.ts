import { NextResponse } from "next/server";
import type { Data } from "@measured/puck";
import type { BpjsPuckProps } from "@/lib/puck/puck-config";
import {
  generateBpjsUiFromPrompt,
  type AiProviderOption,
  type AiUiStylePreset,
} from "@/lib/ai/bpjs-ai-generator";

const ALLOWED_TYPES = new Set([
  "Container", "Grid2Col", "Card", "SectionHeading", "Divider",
  "Button", "IconButton", "ButtonGroup", "Link", "Breadcrumb", "Pagination",
  "Tabs", "Stepper", "SidebarMenu", "AppBar", "DropdownMenu",
  "TextField", "Textarea", "Select", "MultiSelect", "Combobox", "Checkbox",
  "RadioGroup", "Switch", "DatePicker", "DateTimePicker", "DatePickerRange",
  "TimePicker", "FileUpload", "SearchField", "FormLayout", "ValidationMessage",
  "Table", "StatCard", "List", "Badge", "Avatar", "Tooltip", "Popover",
  "Accordion", "Timeline", "EmptyState", "SkeletonLoader", "ProgressBar", "Spinner",
  "Alert", "Toast", "ModalDialog", "Drawer", "Banner",
]);

const SYSTEM_PROMPT = `You are a BPJS Kesehatan UI/UX Architect generating Puck visual editor JSON layouts.
Return ONLY valid JSON (no markdown explanation outside JSON) matching this structure:
{
  "title": "Short Indonesian page title",
  "summary": "1 sentence Indonesian summary",
  "data": {
    "root": {},
    "content": [
      { "type": "AppBar", "props": { "id": "u1", "title": "...", "subTitle": "...", "userName": "Peserta JKN", "showSearch": true } }
    ],
    "zones": {}
  }
}
Allowed component types: ${Array.from(ALLOWED_TYPES).join(", ")}.
Key prop schemas:
- AppBar: { id, title, subTitle, userName, showSearch }
- Breadcrumb: { id, homeText, sectionText, currentText }
- SectionHeading: { id, badge, title, description }
- Alert: { id, title, message, type: "info"|"success"|"warning"|"danger" }
- Banner: { id, text, ctaText, type: "info"|"success" }
- StatCard: { id, title, value, trendText, trendType: "positive"|"neutral"|"negative", theme: "green"|"navy"|"blue" }
- TextField: { id, label, placeholder, helperText, required, hasError, errorMessage }
- Select: { id, label, option1, option2, option3, required }
- Textarea: { id, label, placeholder, rows, helperText }
- DatePicker: { id, label, placeholder, helperText, required }
- FileUpload: { id, label, hint, accept }
- Checkbox: { id, label, checked, helperText }
- Switch: { id, label, checked, description }
- Button: { id, label, variant: "primary"|"secondary"|"outline"|"danger"|"success", size: "normal", fullWidth }
- ButtonGroup: { id, primaryText, secondaryText, dangerText }
- SearchField: { id, placeholder, buttonLabel }
- Table: { id, title, col1, col2, col3, col4 }
- Pagination: { id, currentPage, totalPages }
- Stepper: { id, step1, step2, step3, currentStep: "1"|"2"|"3" }
- Tabs: { id, tab1, tab2, tab3, activeTab: "1"|"2"|"3" }
- Timeline: { id, step1, desc1, step2, desc2, step3, desc3 }
- Accordion: { id, title1, content1, title2, content2 }
- ProgressBar: { id, label, percentage }
- Card: { id, title, subtitle, bordered: true, shadow: "md" } (zone: "<id>:card-body")
- Grid2Col: { id, gap: "md", ratio: "1:1" } (zones: "<id>:col-left", "<id>:col-right")
- FormLayout: { id, title, description, columns: "1"|"2" } (zone: "<id>:form-fields")

Always use formal Indonesian (EYD V, sapaan "Anda") and authentic BPJS Kesehatan / JKN terminology. Every component MUST have a unique string "id" inside props.`;

function extractJsonBlock(text: string): Record<string, unknown> | null {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : text.trim();
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1) return null;
  try {
    return JSON.parse(candidate.slice(start, end + 1)) as Record<string, unknown>;
  } catch {
    return null;
  }
}

type RawItem = { type?: string; props?: Record<string, unknown> };

function sanitizePuckData(raw: unknown): Data<BpjsPuckProps> | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as {
    root?: Record<string, unknown>;
    content?: RawItem[];
    zones?: Record<string, RawItem[]>;
  };
  if (!Array.isArray(obj.content)) return null;

  let seq = 1;
  const normalizeList = (list: RawItem[]) =>
    list
      .filter((item) => item && typeof item.type === "string" && ALLOWED_TYPES.has(item.type))
      .map((item) => ({
        type: item.type!,
        props: {
          ...(item.props || {}),
          id:
            typeof item.props?.id === "string" && item.props.id.trim()
              ? item.props.id
              : `ai-${item.type!.toLowerCase()}-${seq++}`,
        },
      }));

  const content = normalizeList(obj.content);
  if (content.length === 0) return null;

  const zones: Record<string, ReturnType<typeof normalizeList>> = {};
  if (obj.zones && typeof obj.zones === "object") {
    for (const [k, v] of Object.entries(obj.zones)) {
      if (Array.isArray(v)) {
        zones[k] = normalizeList(v);
      }
    }
  }

  return {
    root: obj.root || {},
    content,
    zones,
  } as unknown as Data<BpjsPuckProps>;
}

function collectComponentTypes(data: Data<BpjsPuckProps>): string[] {
  const set = new Set<string>();
  const content = (data.content || []) as { type?: string }[];
  content.forEach((c) => c.type && set.add(c.type));
  const zones = (data.zones || {}) as Record<string, { type?: string }[]>;
  Object.values(zones).forEach((arr) => arr?.forEach((c) => c.type && set.add(c.type)));
  return Array.from(set);
}

async function callOpenAiCompatible({
  endpoint,
  apiKey,
  model,
  prompt,
  style,
  extraHeaders,
  allowJsonMode = true,
}: {
  endpoint: string;
  apiKey?: string;
  model: string;
  prompt: string;
  style: string;
  extraHeaders?: Record<string, string>;
  allowJsonMode?: boolean;
}): Promise<{ parsed: Record<string, unknown> | null; error?: string }> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(extraHeaders || {}),
  };
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  const makeBody = (withJsonMode: boolean) => ({
    model,
    temperature: 0.3,
    ...(withJsonMode ? { response_format: { type: "json_object" } } : {}),
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: `Style preference: ${style}\nUser prompt: ${prompt}` },
    ],
  });

  let res = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify(makeBody(allowJsonMode)),
  });

  // Many free/local models reject response_format=json_object — retry cleanly without it
  if (!res.ok && allowJsonMode && (res.status === 400 || res.status === 422)) {
    res = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(makeBody(false)),
    });
  }

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    return {
      parsed: null,
      error: `HTTP ${res.status}${errText ? `: ${errText.slice(0, 140)}` : ""}`,
    };
  }

  const json = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const rawText = json.choices?.[0]?.message?.content;
  if (!rawText) return { parsed: null, error: "Respon model kosong" };

  const parsed = extractJsonBlock(rawText);
  if (!parsed) return { parsed: null, error: "Output model bukan JSON valid" };
  return { parsed };
}

async function tryOpenRouter(
  prompt: string,
  style: string,
  overrideKey?: string,
  overrideModel?: string
) {
  const apiKey = (overrideKey || process.env.OPENROUTER_API_KEY || "").trim();
  const requestedModel = (overrideModel || process.env.OPENROUTER_MODEL || "openrouter/free").trim();
  if (!apiKey) {
    return { parsed: null, model: requestedModel, error: "OPENROUTER_API_KEY belum diisi" };
  }

  const extraHeaders = {
    "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    "X-Title": "BPJS Kesehatan UIUX Framework",
  };

  let result = await callOpenAiCompatible({
    endpoint: "https://openrouter.ai/api/v1/chat/completions",
    apiKey,
    model: requestedModel,
    prompt,
    style,
    extraHeaders,
    allowJsonMode: !requestedModel.endsWith(":free") && requestedModel !== "openrouter/free",
  });

  // Auto-retry with `openrouter/free` if account has 0 credits (HTTP 402) or model unavailable/rate-limited (404/429)
  if (
    !result.parsed &&
    requestedModel !== "openrouter/free" &&
    result.error &&
    /HTTP (402|404|429)/.test(result.error)
  ) {
    const freeRetry = await callOpenAiCompatible({
      endpoint: "https://openrouter.ai/api/v1/chat/completions",
      apiKey,
      model: "openrouter/free",
      prompt,
      style,
      extraHeaders,
      allowJsonMode: false,
    });
    if (freeRetry.parsed) {
      return { ...freeRetry, model: "openrouter/free" };
    }
    return { ...freeRetry, model: "openrouter/free" };
  }

  return { ...result, model: requestedModel };
}

async function tryLocalAi(
  prompt: string,
  style: string,
  overrideBaseUrl?: string,
  overrideModel?: string
) {
  const baseUrl = (
    overrideBaseUrl ||
    process.env.LOCAL_AI_BASE_URL ||
    "http://127.0.0.1:11434/v1"
  )
    .trim()
    .replace(/\/+$/, "");
  const model = (overrideModel || process.env.LOCAL_AI_MODEL || "qwen2.5:7b").trim();

  const result = await callOpenAiCompatible({
    endpoint: `${baseUrl}/chat/completions`,
    apiKey: process.env.LOCAL_AI_API_KEY || "local",
    model,
    prompt,
    style,
    allowJsonMode: true,
  });

  return { ...result, model };
}

async function tryGemini(prompt: string, style: string, overrideModel?: string) {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  const model = (overrideModel || process.env.GEMINI_MODEL || "gemini-2.0-flash").trim();
  if (!apiKey) return { parsed: null, model, error: "GEMINI_API_KEY belum diisi" };

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: `${SYSTEM_PROMPT}\n\nStyle preference: ${style}\nUser prompt: ${prompt}` }],
          },
        ],
        generationConfig: { temperature: 0.3, responseMimeType: "application/json" },
      }),
    }
  );
  if (!res.ok) return { parsed: null, model, error: `Gemini HTTP ${res.status}` };
  const json = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text;
  return { parsed: rawText ? extractJsonBlock(rawText) : null, model };
}

async function tryOpenAi(prompt: string, style: string, overrideModel?: string) {
  const apiKey = (process.env.OPENAI_API_KEY || "").trim();
  const model = (overrideModel || process.env.OPENAI_MODEL || "gpt-4o-mini").trim();
  if (!apiKey) return { parsed: null, model, error: "OPENAI_API_KEY belum diisi" };

  const result = await callOpenAiCompatible({
    endpoint: "https://api.openai.com/v1/chat/completions",
    apiKey,
    model,
    prompt,
    style,
  });
  return { ...result, model };
}

/** Reports configured server providers without exposing secret keys */
export async function GET() {
  return NextResponse.json({
    providers: {
      openrouter: {
        configured: Boolean(process.env.OPENROUTER_API_KEY),
        defaultModel: process.env.OPENROUTER_MODEL || "openrouter/free",
      },
      localAi: {
        configured: Boolean(process.env.LOCAL_AI_BASE_URL),
        defaultBaseUrl: process.env.LOCAL_AI_BASE_URL || "http://127.0.0.1:11434/v1",
        defaultModel: process.env.LOCAL_AI_MODEL || "qwen2.5:7b",
      },
      gemini: {
        configured: Boolean(process.env.GEMINI_API_KEY),
        defaultModel: process.env.GEMINI_MODEL || "gemini-2.0-flash",
      },
      openai: {
        configured: Boolean(process.env.OPENAI_API_KEY),
        defaultModel: process.env.OPENAI_MODEL || "gpt-4o-mini",
      },
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      prompt?: string;
      style?: AiUiStylePreset;
      provider?: AiProviderOption;
      model?: string;
      apiKey?: string;
      localBaseUrl?: string;
    };

    const prompt = (body.prompt || "").trim();
    const style: AiUiStylePreset = body.style || "auto";
    const provider: AiProviderOption = body.provider || "auto";

    if (!prompt) {
      return NextResponse.json({ error: "Prompt tidak boleh kosong." }, { status: 400 });
    }

    const buildSuccess = (
      engine: "openrouter" | "local-ai" | "gemini" | "openai",
      model: string,
      parsed: Record<string, unknown>
    ) => {
      const sanitized = sanitizePuckData(parsed.data);
      if (!sanitized) return null;
      return NextResponse.json({
        title: String(parsed.title || "Halaman BPJS Kesehatan"),
        summary: String(parsed.summary || `Tata letak dihasilkan menggunakan ${engine} (${model}).`),
        engine,
        model,
        componentsUsed: collectComponentTypes(sanitized),
        data: sanitized,
      });
    };

    let fallbackReason: string | undefined;

    if (provider === "openrouter") {
      try {
        const res = await tryOpenRouter(prompt, style, body.apiKey, body.model);
        if (res.parsed) {
          const ok = buildSuccess("openrouter", res.model, res.parsed);
          if (ok) return ok;
          fallbackReason = "OpenRouter mengembalikan struktur di luar skema Puck — fallback ke BPJS Smart Engine.";
        } else {
          fallbackReason = `OpenRouter gagal (${res.error || "tidak merespons"}) — fallback ke BPJS Smart Engine.`;
        }
      } catch (err) {
        fallbackReason = `Koneksi OpenRouter gagal (${err instanceof Error ? err.message : "network error"}) — fallback ke BPJS Smart Engine.`;
      }
    } else if (provider === "local-ai") {
      try {
        const res = await tryLocalAi(prompt, style, body.localBaseUrl, body.model);
        if (res.parsed) {
          const ok = buildSuccess("local-ai", res.model, res.parsed);
          if (ok) return ok;
          fallbackReason = "Model lokal mengembalikan struktur di luar skema Puck — fallback ke BPJS Smart Engine.";
        } else {
          fallbackReason = `AI Lokal gagal (${res.error || "server tidak aktif"}) — fallback ke BPJS Smart Engine.`;
        }
      } catch {
        fallbackReason = "Server AI Lokal (Ollama/LM Studio) tidak terjangkau — fallback ke BPJS Smart Engine.";
      }
    } else if (provider === "auto") {
      // Priority in auto mode: OpenRouter -> Gemini -> OpenAI -> Local AI (if env configured) -> BPJS Smart Engine
      try {
        if (body.apiKey || process.env.OPENROUTER_API_KEY) {
          const res = await tryOpenRouter(prompt, style, body.apiKey, body.model);
          if (res.parsed) {
            const ok = buildSuccess("openrouter", res.model, res.parsed);
            if (ok) return ok;
          } else if (res.error) {
            fallbackReason = `OpenRouter (${res.error}) — fallback ke BPJS Smart Engine.`;
          }
        }
        if (process.env.GEMINI_API_KEY) {
          const res = await tryGemini(prompt, style, body.model);
          if (res.parsed) {
            const ok = buildSuccess("gemini", res.model, res.parsed);
            if (ok) return ok;
          }
        }
        if (process.env.OPENAI_API_KEY) {
          const res = await tryOpenAi(prompt, style, body.model);
          if (res.parsed) {
            const ok = buildSuccess("openai", res.model, res.parsed);
            if (ok) return ok;
          }
        }
        if (process.env.LOCAL_AI_BASE_URL) {
          const res = await tryLocalAi(prompt, style, body.localBaseUrl, body.model);
          if (res.parsed) {
            const ok = buildSuccess("local-ai", res.model, res.parsed);
            if (ok) return ok;
          }
        }
      } catch {
        // Fallback smoothly below
      }
    }

    const generated = generateBpjsUiFromPrompt(prompt, style);
    return NextResponse.json({
      ...generated,
      fallbackReason,
    });
  } catch {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  }
}
