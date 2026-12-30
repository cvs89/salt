const assert = require("node:assert/strict");
const { test, after } = require("node:test");
const { mkdtempSync, rmSync } = require("node:fs");
const { execFileSync } = require("node:child_process");
const { join } = require("node:path");
const { tmpdir } = require("node:os");

const temp = mkdtempSync(join(tmpdir(), "salt-contact-"));
after(() => rmSync(temp, { recursive: true, force: true }));
execFileSync(process.execPath, [
  require.resolve("typescript/bin/tsc"),
  "--module", "commonjs", "--target", "ES2022", "--skipLibCheck",
  "--strict", "--outDir", temp, "src/app/api/contact/route.ts",
], { stdio: "inherit" });
const { POST } = require(join(temp, "app/api/contact/route.js"));
const originalFetch = global.fetch;
const originalKey = process.env.RESEND_API_KEY;
const originalFrom = process.env.RESEND_FROM_EMAIL;
after(() => {
  global.fetch = originalFetch;
  if (originalKey === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = originalKey;
  if (originalFrom === undefined) delete process.env.RESEND_FROM_EMAIL;
  else process.env.RESEND_FROM_EMAIL = originalFrom;
});
const valid = {
  firstName: "QA", lastName: "Tester", email: "tester@example.com",
  services: ["Brand Strategy", "Public Relations"], message: "Local test only",
  companyWebsite: "",
};
let ip = 0;
const request = (data = valid, headers = {}, raw = false) =>
  new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "http://localhost", "x-forwarded-for": "192.0.2." + (++ip), ...headers },
    body: raw ? data : JSON.stringify(data),
  });

test("unconfigured route never claims success", async () => {
  delete process.env.RESEND_API_KEY;
  delete process.env.RESEND_FROM_EMAIL;
  global.fetch = () => { throw new Error("Network must not be contacted"); };
  assert.equal((await POST(request())).status, 503);
});
test("validates payload and blocks bots and foreign origins", async () => {
  for (const payload of [
    { ...valid, firstName: " " }, { ...valid, email: "not-an-email" },
    { ...valid, services: ["Unknown"] }, { ...valid, companyWebsite: "spam" },
    { ...valid, message: "a".repeat(4001) }, { ...valid, email: "a@example.com\nb@example.com" },
    [], null,
  ]) assert.equal((await POST(request(payload))).status, 400);
  assert.equal((await POST(request(valid, { origin: "https://other.test" }))).status, 403);
  assert.equal((await POST(request(valid, { "sec-fetch-site": "cross-site" }))).status, 403);
  assert.equal((await POST(request(valid, { "content-type": "text/plain" }))).status, 415);
  assert.equal((await POST(request("invalid json", {}, true))).status, 400);
  assert.equal((await POST(request("x".repeat(25000), {}, true))).status, 413);
});
test("uses verified server sender, fixed recipient, reply-to, plain text and stable idempotency", async () => {
  process.env.RESEND_API_KEY = "mock-only-never-network";
  process.env.RESEND_FROM_EMAIL = "SALT Website <enquiries@notify.saltworldwide.in>";
  let calls = [];
  global.fetch = async (url, options) => {
    calls.push({ url, options });
    return Response.json({ id: "mock-id" });
  };
  const payload = { ...valid, to: ["attacker@example.com"], from: "attacker@example.com", message: "<b>Plain text</b>" };
  assert.equal((await POST(request(payload))).status, 200);
  assert.equal((await POST(request(payload))).status, 200);
  assert.equal(calls.length, 2);
  const { url, options } = calls[0];
  const sent = JSON.parse(options.body);
  assert.equal(url, "https://api.resend.com/emails");
  assert.equal(options.headers.Authorization, "Bearer mock-only-never-network");
  assert.deepEqual(sent.to, ["getsalt@saltworldwide.in"]);
  assert.equal(sent.from, process.env.RESEND_FROM_EMAIL);
  assert.equal(sent.reply_to, valid.email);
  assert.equal(sent.subject, "New Website Enquiry | SALT");
  assert.match(sent.text, /Brand Strategy, Public Relations/);
  assert.match(sent.text, /<b>Plain text<\/b>/);
  assert.equal(sent.html, undefined);
  assert.equal(options.headers["Idempotency-Key"], calls[1].options.headers["Idempotency-Key"]);
});
test("provider rejection, invalid acceptance and network failure preserve truthful error", async () => {
  for (const response of [Response.json({ error: "private" }, { status: 403 }), Response.json({}), null]) {
    global.fetch = async () => { if (!response) throw new Error("timeout"); return response; };
    const result = await POST(request());
    assert.equal(result.status, 502);
    assert.equal((await result.json()).ok, false);
  }
});
test("per-IP rate limit prevents excess sends", async () => {
  let count = 0;
  global.fetch = async () => { count++; return Response.json({ id: "mock" }); };
  for (let n = 0; n < 5; n++) {
    assert.equal((await POST(request(valid, { "x-forwarded-for": "192.0.2.250" }))).status, 200);
  }
  assert.equal((await POST(request(valid, { "x-forwarded-for": "192.0.2.250" }))).status, 429);
  assert.equal(count, 5);
});
