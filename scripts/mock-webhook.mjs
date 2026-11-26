/**
 * Local stand-in for the Google Apps Script web app, for testing the lead flow.
 *   node scripts/mock-webhook.mjs            → accepts and logs every lead on :4000
 *   MOCK_FAIL=1 node scripts/mock-webhook.mjs → answers 500 (to test the error state)
 * Then run the site with LEADS_WEBHOOK_URL=http://localhost:4000 (and optionally
 * LEADS_NOTIFY_WEBHOOK_URL=http://localhost:4000/notify).
 */
import { createServer } from "node:http";

const fail = process.env.MOCK_FAIL === "1";
createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    console.log(`\n[mock] ${req.method} ${req.url}`);
    try {
      console.log(JSON.stringify(JSON.parse(body), null, 2));
    } catch {
      console.log(body);
    }
    res.writeHead(fail ? 500 : 200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(fail ? { ok: false, error: "mock failure" } : { ok: true }));
  });
}).listen(Number(process.env.PORT || 4000), () => console.log(`[mock] listening on :${process.env.PORT || 4000}${fail ? " (failing)" : ""}`));
