import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { beforeEach, test } from "node:test";
import { addRow, cloudflare, load, reset, tables } from "./server.mjs";

const register = await load("tunnel-register");
const usage = await load("capture-app-usage");

const ago = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
const start = (device, body = {}) => register("", { headers: { "x-device-id": device }, body });
const parked = () => tables.tunnel_registrations.filter((row) => row.parked_at).map((row) => row.slug);

/** An address given out before. `asked` is when the app last asked, `closed` when it was last connected. */
function address(slug, { asked = 90, closed = 90, ...tunnel } = {}) {
  const device = randomUUID();
  const id = randomUUID();
  cloudflare.tunnels.set(id, { id, status: "down", conns_active_at: ago(200), conns_inactive_at: ago(closed), ...tunnel });
  cloudflare.records.set(`${slug}.stageflo.app`, `${id}.cfargotunnel.com`);
  addRow("tunnel_registrations", {
    slug, cf_tunnel_id: id, cf_credentials: { token: slug }, device_id: device, parked_at: null, last_connected_at: ago(asked),
  });
  return device;
}

beforeEach(reset);

test("with room left, a new copy gets an address and nobody loses theirs", async () => {
  address("old-one");
  const answer = await start(randomUUID());
  assert.equal(answer.status, 200);
  assert.ok(cloudflare.records.has(answer.body.hostname));
  assert.equal(cloudflare.records.size, 2);
  assert.deepEqual(parked(), []);
});

test("when it is full, only the address unused longest makes room", async () => {
  address("unused-70", { asked: 70, closed: 70 });
  address("unused-200", { asked: 200, closed: 200 });
  address("last-week", { asked: 7, closed: 7 });
  cloudflare.room = 3;
  const answer = await start(randomUUID());
  assert.equal(answer.status, 200);
  assert.deepEqual(parked(), ["unused-200"]);
  assert.deepEqual([...cloudflare.records.keys()].sort(), [answer.body.hostname, "last-week.stageflo.app", "unused-70.stageflo.app"].sort());
});

test("an address in use is never taken, however little we heard from it", async () => {
  address("connected", { status: "healthy", conns_inactive_at: null });
  address("last-sunday", { closed: 4 });
  address("reports-only");
  addRow("app_installations", { install_id: "a", tunnel_hostname: "reports-only.stageflo.app", last_seen_at: ago(3) });
  cloudflare.room = 3;
  assert.equal((await start(randomUUID())).status, 502);
  assert.deepEqual(parked(), []);
  assert.equal(cloudflare.records.size, 3);
  assert.equal(cloudflare.tunnels.size, 3, "the tunnel without an address is removed again");
});

test("nothing is taken when Cloudflare does not say whether it is used", async () => {
  address("unclear", { status: "down", conns_inactive_at: null, conns_active_at: null });
  cloudflare.room = 1;
  assert.equal((await start(randomUUID())).status, 502);
  assert.deepEqual(parked(), []);
});

test("a record that somebody set up by hand is left alone", async () => {
  address("by-hand");
  cloudflare.records.set("by-hand.stageflo.app", "elsewhere.example");
  cloudflare.room = 1;
  assert.equal((await start(randomUUID())).status, 502);
  assert.equal(cloudflare.records.get("by-hand.stageflo.app"), "elsewhere.example");
  assert.deepEqual(parked(), []);
});

test("a church that comes back gets the same address, and another unused one makes room", async () => {
  const device = address("church-one", { asked: 200, closed: 200 });
  address("church-two");
  cloudflare.room = 2;
  await start(randomUUID());
  assert.deepEqual(parked(), ["church-one"]);
  const back = await start(device, { desired_slug: "church-one" });
  assert.equal(back.status, 200);
  assert.equal(back.body.hostname, "church-one.stageflo.app");
  assert.deepEqual(back.body.credentials, { token: "church-one" });
  assert.ok(cloudflare.records.has("church-one.stageflo.app"));
  assert.deepEqual(parked(), ["church-two"]);
});

test("an older version, which only reports, gets its address back too", async () => {
  address("church-one");
  cloudflare.room = 1;
  await start(randomUUID());
  assert.deepEqual(parked(), ["church-one"]);
  cloudflare.room = 2;
  const report = {
    eventType: "heartbeat", installId: "a", installedAt: ago(200), firstVersion: "2.1.20", currentVersion: "2.1.20",
    tunnelMode: "named", tunnelActive: true, tunnelHostname: "church-one.stageflo.app",
  };
  assert.equal((await usage("", { body: report })).status, 200);
  assert.ok(cloudflare.records.has("church-one.stageflo.app"));
  assert.deepEqual(parked(), []);
});

test("a report is counted even when the address cannot be brought back", async () => {
  address("church-one");
  tables.tunnel_registrations[0].parked_at = ago(1);
  cloudflare.down = true;
  const report = { eventType: "heartbeat", installId: "a", installedAt: ago(200), firstVersion: "2.1.20", currentVersion: "2.1.20", tunnelMode: "named", tunnelHostname: "church-one.stageflo.app" };
  assert.equal((await usage("", { body: report })).status, 200);
  assert.equal(tables.app_installations.length, 1);
  assert.deepEqual(parked(), ["church-one"]);
});
