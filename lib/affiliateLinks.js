// Maps each licensed bookmaker (see GC_LICENSED_BOOKMAKERS in oddsClient.js) to its
// affiliate program's base URL + the tracking parameter convention that program uses.
//
// HOW TO FILL THIS IN FOR REAL:
// 1. Sign up for each operator's affiliate program (many are on shared networks —
//    Income Access, Raketech, Better Collective — so one signup can cover several
//    brands; check before applying to each individually).
// 2. Once approved, each program gives you a base tracking link and your own
//    affiliate/sub ID. Replace the placeholder `base` and `subIdParam` below.
// 3. Until real links are filled in, every bookmaker falls back to its plain
//    homepage (see `resolve()`) — so the site stays fully functional and never
//    shows a broken link, it just doesn't earn commission yet.
//
// AFFILIATE_SUB_ID identifies *this* site to the affiliate network so clicks get
// attributed to you. Set it as a Vercel environment variable once you have one
// (falls back to "oddsviewuk" for local/demo use).
const SUB_ID = process.env.AFFILIATE_SUB_ID || "oddsviewuk";

const AFFILIATE_LINKS = {
  "bet365": { homepage: "https://www.bet365.com", base: null, subIdParam: null },
  "sky bet": { homepage: "https://www.skybet.com", base: null, subIdParam: null },
  "william hill": { homepage: "https://www.williamhill.com", base: null, subIdParam: null },
  "paddy power": { homepage: "https://www.paddypower.com", base: null, subIdParam: null },
  "betfair": { homepage: "https://www.betfair.com", base: null, subIdParam: null },
  "betfair sportsbook": { homepage: "https://www.betfair.com", base: null, subIdParam: null },
  "ladbrokes": { homepage: "https://www.ladbrokes.com", base: null, subIdParam: null },
  "coral": { homepage: "https://www.coral.co.uk", base: null, subIdParam: null },
  "betfred (uk)": { homepage: "https://www.betfred.com", base: null, subIdParam: null },
  "betfred": { homepage: "https://www.betfred.com", base: null, subIdParam: null },
  "unibet (uk)": { homepage: "https://www.unibet.co.uk", base: null, subIdParam: null },
  "unibet": { homepage: "https://www.unibet.co.uk", base: null, subIdParam: null },
  "888sport": { homepage: "https://www.888sport.com", base: null, subIdParam: null },
  "betway": { homepage: "https://www.betway.com", base: null, subIdParam: null },
  "leovegas": { homepage: "https://www.leovegas.com", base: null, subIdParam: null },
  "boylesports": { homepage: "https://www.boylesports.com", base: null, subIdParam: null },
  "grosvenor": { homepage: "https://www.grosvenorcasinos.com", base: null, subIdParam: null },
  "virgin bet": { homepage: "https://www.virginbet.com", base: null, subIdParam: null },
  "livescore bet": { homepage: "https://www.livescorebet.com", base: null, subIdParam: null },
  "casumo": { homepage: "https://www.casumo.com", base: null, subIdParam: null },
  "smarkets": { homepage: "https://smarkets.com", base: null, subIdParam: null },
  "matchbook": { homepage: "https://www.matchbook.com", base: null, subIdParam: null },
  "betano (uk)": { homepage: "https://www.betano.com", base: null, subIdParam: null },
  "betano": { homepage: "https://www.betano.com", base: null, subIdParam: null },
  "bet victor": { homepage: "https://www.betvictor.com", base: null, subIdParam: null },
  "betvictor": { homepage: "https://www.betvictor.com", base: null, subIdParam: null },
};

/**
 * Resolve the outbound URL for a given bookmaker display name.
 * Returns a real affiliate tracking link once `base` is configured for that
 * bookmaker; otherwise falls back to the plain homepage so the button is
 * never broken, just not yet monetized.
 */
function resolveAffiliateUrl(bookmakerTitle) {
  const entry = AFFILIATE_LINKS[(bookmakerTitle || "").trim().toLowerCase()];
  if (!entry) return null;

  if (entry.base) {
    const url = new URL(entry.base);
    if (entry.subIdParam) url.searchParams.set(entry.subIdParam, SUB_ID);
    return url.toString();
  }
  return entry.homepage;
}

function isKnownBookmaker(bookmakerTitle) {
  return Boolean(AFFILIATE_LINKS[(bookmakerTitle || "").trim().toLowerCase()]);
}

module.exports = { resolveAffiliateUrl, isKnownBookmaker, SUB_ID };
