// Runs our Supabase functions in Node with a pretend database and a pretend email service, so
// they can be tested without Deno, Docker or the real server.
import { registerHooks } from "node:module";
import { randomUUID } from "node:crypto";

const FAKE = "data:text/javascript,export const createClient = () => globalThis.fakeDatabase;";
registerHooks({
  resolve: (specifier, context, next) =>
    specifier.startsWith("npm:@supabase/supabase-js")
      ? { url: FAKE, shortCircuit: true }
      : next(specifier, context),
});

export const tables = {};
export const emails = [];
/** Runs just before the next insert: what another request does at the same moment. */
export const meanwhile = { insert: null };

const UNIQUE = { download_leads: "email", app_installations: "install_id" };
const DEFAULTS = {
  download_leads: () => ({
    created_at: new Date().toISOString(),
    unsubscribe_token: randomUUID(),
    unsubscribed_at: null,
    onboarding_step_2_sent_at: null,
    onboarding_step_3_sent_at: null,
    onboarding_step_4_sent_at: null,
    onboarding_sequence_completed_at: null,
    onboarding_attempt_count: 0,
    redownload_count: 0,
    last_redownload_at: null,
  }),
};

export function addRow(table, row) {
  const full = { id: randomUUID(), ...DEFAULTS[table]?.(), ...row };
  (tables[table] ??= []).push(full);
  return full;
}

class Query {
  constructor(table) {
    Object.assign(this, { table, action: "select", filters: [], max: Infinity, sort: null, one: false });
  }
  select() { return this; }
  returns() { return this; }
  insert(values) { return Object.assign(this, { action: "insert", values }); }
  update(values) { return Object.assign(this, { action: "update", values }); }
  eq(column, value) { this.filters.push((row) => row[column] === value); return this; }
  is(column, value) { this.filters.push((row) => (row[column] ?? null) === value); return this; }
  lt(column, value) { this.filters.push((row) => row[column] < value); return this; }
  order(column, { ascending }) { this.sort = { column, ascending }; return this; }
  limit(max) { this.max = max; return this; }
  maybeSingle() { this.one = true; return this; }
  single() { return this.maybeSingle(); }
  run() {
    if (this.action === "insert") {
      const before = meanwhile.insert;
      meanwhile.insert = null;
      before?.();
      const key = UNIQUE[this.table];
      if (key && tables[this.table]?.some((row) => row[key] === this.values[key])) {
        return { data: null, error: { code: "23505" } };
      }
      const row = addRow(this.table, this.values);
      return { data: this.one ? row : [row], error: null };
    }
    let rows = (tables[this.table] ?? []).filter((row) => this.filters.every((keep) => keep(row)));
    if (this.action === "update") rows.forEach((row) => Object.assign(row, this.values));
    if (this.sort) {
      const { column, ascending } = this.sort;
      rows = rows.toSorted((a, b) => String(a[column]).localeCompare(String(b[column])) * (ascending ? 1 : -1));
    }
    rows = rows.slice(0, Math.min(this.max, 1000)); // The real one never answers with more either.
    return { data: this.one ? (rows[0] ?? null) : rows, error: null };
  }
  then(resolve, reject) { return Promise.resolve().then(() => this.run()).then(resolve, reject); }
}

globalThis.fakeDatabase = { from: (table) => new Query(table) };

const env = {
  SUPABASE_URL: "https://project.example",
  SUPABASE_SERVICE_ROLE_KEY: "service",
  ADMIN_API_KEY: "admin",
  RESEND_API_KEY: "resend",
  RESEND_FROM_EMAIL: "StageFlo <hello@example.com>",
};
let handler;
globalThis.Deno = { env: { get: (name) => env[name] }, serve: (handle) => (handler = handle) };
globalThis.fetch = async (url, init) => {
  if (String(url) !== "https://api.resend.com/emails") throw new Error(`Unexpected request to ${url}`);
  emails.push(JSON.parse(init.body));
  return Response.json({ id: `email-${emails.length}` });
};

export async function load(name) {
  await import(new URL(`../functions/${name}/index.ts`, import.meta.url).href);
  const own = handler;
  return async (path = "", { method = "POST", body, headers } = {}) => {
    const response = await own(
      new Request(`https://project.example/functions/v1/${name}${path}`, {
        method,
        headers: { "x-forwarded-for": randomUUID(), ...headers },
        body: body && JSON.stringify(body),
      }),
    );
    return { status: response.status, body: await response.json() };
  };
}

export function reset() {
  for (const name of Object.keys(tables)) delete tables[name];
  emails.length = 0;
}
