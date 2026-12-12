import { ArrowUpRight } from "lucide-react";

type OpenApiOperation = {
  operationId?: string;
  summary?: string;
  tags?: string[];
  parameters?: Array<{ name?: string; in?: string; required?: boolean }>;
  requestBody?: {
    required?: boolean;
    content?: Record<string, { schema?: OpenApiSchema }>;
  };
  responses?: Record<string, { description?: string; content?: Record<string, { schema?: OpenApiSchema }> }>;
};

type OpenApiSchema = {
  $ref?: string;
  type?: string | string[];
  description?: string;
  properties?: Record<string, OpenApiSchema>;
  required?: string[];
  items?: OpenApiSchema;
  enum?: unknown[];
};

type OpenApiSpec = {
  info?: { title?: string; version?: string; description?: string };
  paths?: Record<string, Partial<Record<HttpMethod, OpenApiOperation>>>;
  components?: { schemas?: Record<string, OpenApiSchema> };
  tags?: Array<{ name?: string; description?: string }>;
};

type HttpMethod = "get" | "post" | "put" | "patch" | "delete";
type Locale = "en" | "ja";

type OperationEntry = {
  path: string;
  method: HttpMethod;
  operation: OpenApiOperation;
};

const methods: HttpMethod[] = ["get", "post", "put", "patch", "delete"];

const copy = {
  en: {
    eyebrow: "API reference",
    title: "Tastile v1 API contracts",
    lead:
      "A server-rendered reference generated from the canonical OpenAPI snapshot vendored in this repository. It is readable without a running Core service, but the contract does not prove service availability or signup eligibility.",
    download: "Download OpenAPI YAML",
    repository: "Open the public contract source",
    operations: "Operations",
    schemas: "Schema index",
    paths: "paths",
    schemaCount: "schemas",
    tags: "groups",
    contractBoundary: "Contract boundary",
    boundaryBody:
      "HTTP shape, authentication behavior, implementation status, and production availability are separate facts. Use the availability page for implementation boundaries and the OpenAPI YAML as the machine-readable contract.",
    request: "request",
    responses: "responses",
    required: "required",
    optional: "optional",
    noRequestBody: "no request body",
    schemaLead:
      "Expand a schema to inspect its top-level shape. Nested validation rules and exact wire types are defined by the machine-readable OpenAPI document.",
    untagged: "Ungrouped",
  },
  ja: {
    eyebrow: "APIリファレンス",
    title: "Tastile v1 API契約",
    lead:
      "このリポジトリに固定されたOpenAPI正本から生成した、サーバー描画の公開リファレンスです。Coreサービスが停止していても読めますが、契約の存在はサービス稼働や登録可否の証明ではありません。",
    download: "OpenAPI YAMLを取得",
    repository: "公開契約ソースを開く",
    operations: "操作",
    schemas: "スキーマ索引",
    paths: "経路",
    schemaCount: "スキーマ",
    tags: "グループ",
    contractBoundary: "契約の境界",
    boundaryBody:
      "HTTPの形、認証挙動、実装状態、本番提供状態は別の事実です。実装境界は提供状況ページを、機械可読な正確な契約はOpenAPI YAMLを参照してください。",
    request: "要求",
    responses: "応答",
    required: "必須",
    optional: "任意",
    noRequestBody: "要求本文なし",
    schemaLead:
      "スキーマを開くと最上位の形を確認できます。入れ子の検証規則と正確なwire typeは、機械可読なOpenAPI文書を正本とします。",
    untagged: "未分類",
  },
} as const;

function refName(schema?: OpenApiSchema): string | null {
  if (!schema?.$ref) return null;
  return schema.$ref.split("/").at(-1) ?? schema.$ref;
}

function schemaLabel(schema?: OpenApiSchema): string {
  if (!schema) return "unknown";
  const ref = refName(schema);
  if (ref) return ref;
  if (schema.type === "array") return `${schemaLabel(schema.items)}[]`;
  if (Array.isArray(schema.type)) return schema.type.join(" | ");
  return schema.type ?? "object";
}

function requestLabel(operation: OpenApiOperation, requiredLabel: string, optionalLabel: string, emptyLabel: string): string {
  const content = operation.requestBody?.content;
  const first = content ? Object.values(content)[0] : undefined;
  if (!first) return emptyLabel;
  const requirement = operation.requestBody?.required ? requiredLabel : optionalLabel;
  return `${schemaLabel(first.schema)} · ${requirement}`;
}

function responseLabels(operation: OpenApiOperation): string[] {
  return Object.entries(operation.responses ?? {}).map(([status, response]) => {
    const first = response.content ? Object.values(response.content)[0] : undefined;
    const schema = first ? ` ${schemaLabel(first.schema)}` : "";
    return `${status}${schema}`;
  });
}

function operationsFromSpec(spec: OpenApiSpec): OperationEntry[] {
  const entries: OperationEntry[] = [];
  for (const [path, pathItem] of Object.entries(spec.paths ?? {})) {
    for (const method of methods) {
      const operation = pathItem[method];
      if (operation) entries.push({ path, method, operation });
    }
  }
  return entries;
}

function groupOperations(entries: OperationEntry[], untagged: string): Array<[string, OperationEntry[]]> {
  const groups = new Map<string, OperationEntry[]>();
  for (const entry of entries) {
    for (const tag of entry.operation.tags?.length ? entry.operation.tags : [untagged]) {
      const group = groups.get(tag) ?? [];
      group.push(entry);
      groups.set(tag, group);
    }
  }
  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b));
}

function operationKey(entry: OperationEntry): string {
  return `${entry.method}-${entry.path}`;
}

function methodTone(method: HttpMethod): string {
  if (method === "get") return "bg-primary/10 text-foreground";
  if (method === "delete") return "bg-danger/10 text-foreground";
  return "bg-warning/10 text-foreground";
}

function inlineMarkdown(text: string, keyPrefix: string) {
  return text.split(/(`[^`]+`)/g).map((part, index) => {
    if (part.length > 2 && part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={`${keyPrefix}-${index}`} className="rounded bg-surface-2 px-1 py-0.5 font-mono text-[0.92em] text-foreground">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function schemaTypeLine(schema: OpenApiSchema): string {
  const pieces = [];
  if (schema.type) pieces.push(Array.isArray(schema.type) ? schema.type.join(" | ") : schema.type);
  if (schema.enum) pieces.push(`enum(${schema.enum.length})`);
  if (schema.required?.length) pieces.push(`required: ${schema.required.join(", ")}`);
  return pieces.length > 0 ? pieces.join(" · ") : "shape";
}

export function ApiReferencePage({ spec, locale }: { spec: OpenApiSpec; locale: Locale }) {
  const t = copy[locale];
  const entries = operationsFromSpec(spec);
  const groups = groupOperations(entries, t.untagged);
  const schemas = Object.entries(spec.components?.schemas ?? {}).sort(([a], [b]) => a.localeCompare(b));
  const pathCount = Object.keys(spec.paths ?? {}).length;

  return (
    <article className="layout-shell max-w-6xl py-12 lg:py-16">
      <p className="text-sm font-medium uppercase tracking-[0.22em] text-foreground-muted">{t.eyebrow}</p>
      <div className="mt-6 max-w-4xl">
        <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl">{t.title}</h1>
        <p className="mt-6 max-w-[68ch] text-lg leading-relaxed text-foreground-muted">{t.lead}</p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href="/openapi.yaml" className="rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background hover:bg-interactive-hover">
          {t.download}
        </a>
        <a
          href="https://github.com/tastile/tastile-openapi"
          className="inline-flex items-center gap-1 rounded-full bg-surface-0 px-5 py-3 text-sm font-medium text-foreground hover:bg-surface-2"
        >
          {t.repository}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>

      <dl className="mt-10 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-surface-0 p-5">
          <dt className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">{t.paths}</dt>
          <dd className="mt-2 text-3xl font-semibold text-foreground">{pathCount}</dd>
        </div>
        <div className="rounded-2xl bg-surface-0 p-5">
          <dt className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">{t.schemaCount}</dt>
          <dd className="mt-2 text-3xl font-semibold text-foreground">{schemas.length}</dd>
        </div>
        <div className="rounded-2xl bg-surface-0 p-5">
          <dt className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">{t.tags}</dt>
          <dd className="mt-2 text-3xl font-semibold text-foreground">{groups.length}</dd>
        </div>
      </dl>

      <section className="mt-12 rounded-2xl bg-surface-0 p-5">
        <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{t.contractBoundary}</h2>
        <p className="mt-3 max-w-[72ch] text-sm leading-relaxed text-foreground-muted">{t.boundaryBody}</p>
      </section>

      <nav className="mt-10 flex flex-wrap gap-2" aria-label={t.operations}>
        {groups.map(([tag, operations]) => (
          <a key={tag} href={`#tag-${tag}`} className="rounded-full bg-surface-0 px-3 py-1.5 text-xs font-medium text-foreground-muted hover:text-foreground">
            {tag} · {operations.length}
          </a>
        ))}
      </nav>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">{t.operations}</h2>
        <div className="mt-7 space-y-12">
          {groups.map(([tag, operations]) => (
            <section key={tag} id={`tag-${tag}`} className="scroll-mt-28">
              <div className="mb-5 flex items-baseline gap-3">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{tag}</h3>
                <p className="text-sm text-foreground-subtle">{operations.length}</p>
              </div>
              <div className="grid gap-4">
                {operations.map((entry) => (
                  <article key={operationKey(entry)} className="rounded-2xl bg-surface-0 p-5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className={`rounded-md px-2 py-1 font-mono text-xs font-bold uppercase ${methodTone(entry.method)}`}>{entry.method}</span>
                      <h4 className="break-all font-mono text-sm font-semibold text-foreground">{entry.path}</h4>
                    </div>
                    {entry.operation.summary ? <p className="mt-3 max-w-[76ch] text-sm leading-relaxed text-foreground-muted">{inlineMarkdown(entry.operation.summary, operationKey(entry))}</p> : null}
                    <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-3">
                      <div>
                        <dt className="font-medium uppercase tracking-[0.14em] text-foreground-subtle">operationId</dt>
                        <dd className="mt-1 break-all font-mono text-foreground-muted">{entry.operation.operationId ?? "—"}</dd>
                      </div>
                      <div>
                        <dt className="font-medium uppercase tracking-[0.14em] text-foreground-subtle">{t.request}</dt>
                        <dd className="mt-1 break-all font-mono text-foreground-muted">
                          {requestLabel(entry.operation, t.required, t.optional, t.noRequestBody)}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-medium uppercase tracking-[0.14em] text-foreground-subtle">{t.responses}</dt>
                        <dd className="mt-1 break-all font-mono text-foreground-muted">{responseLabels(entry.operation).join(" · ")}</dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">{t.schemas}</h2>
        <p className="mt-3 max-w-[72ch] text-sm leading-relaxed text-foreground-muted">{t.schemaLead}</p>
        <div className="mt-7 grid gap-3">
          {schemas.map(([name, schema]) => {
            const properties = Object.keys(schema.properties ?? {});
            return (
              <details key={name} className="rounded-xl bg-surface-0 px-4 py-3">
                <summary className="cursor-pointer font-mono text-sm font-semibold text-foreground">{name}</summary>
                <div className="mt-3 grid gap-2 text-xs leading-relaxed text-foreground-muted">
                  <p className="font-mono">{schemaTypeLine(schema)}</p>
                  {schema.description ? <p>{inlineMarkdown(schema.description, `schema-${name}`)}</p> : null}
                  {properties.length > 0 ? <p className="break-all font-mono">{properties.join(" · ")}</p> : null}
                </div>
              </details>
            );
          })}
        </div>
      </section>
    </article>
  );
}
