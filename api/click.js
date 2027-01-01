const { resolveAffiliateUrl, isKnownBookmaker } = require("../lib/affiliateLinks.js");

// Server resolves the destination from a bookmaker NAME only (never accepts a raw
// redirect URL from the client) — this avoids turning the endpoint into an open
// redirect that could be abused to send users somewhere malicious.
//
// NOTE on persistence: this currently logs each click as structured JSON to
// stdout, which Vercel captures in its Runtime Logs. That's enough to prove the
// flow end-to-end and to manually sanity-check volumes, but it is NOT queryable
// click history — console logs roll off and aren't a database. Before relying on
// this for real commission reconciliation, replace the console.log below with a
// write to a persistent store (Vercel KV / Postgres / Supabase all work fine from
// a serverless function like this one).
module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");

  const { bookmaker, fixtureId, outcome } = req.query;

  if (!bookmaker || !isKnownBookmaker(bookmaker)) {
    res.status(400).json({ error: "Unknown or missing bookmaker" });
    return;
  }

  const destination = resolveAffiliateUrl(bookmaker);

  console.log(
    JSON.stringify({
      event: "affiliate_click",
      bookmaker,
      fixtureId: fixtureId || null,
      outcome: outcome || null,
      destination,
      timestamp: new Date().toISOString(),
    })
  );

  res.writeHead(302, { Location: destination });
  res.end();
};
