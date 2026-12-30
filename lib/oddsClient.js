const API_BASE = "https://api.the-odds-api.com/v4";

async function fetchOdds(sportKey) {
  if (!process.env.ODDS_API_KEY) {
    const { mockOdds } = require("./mockData.js");
    return mockOdds;
  }

  const params = new URLSearchParams({
    apiKey: process.env.ODDS_API_KEY,
    regions: "uk",
    markets: "h2h",
    oddsFormat: "decimal",
  });

  // Only constrain to specific bookmakers if the env var is actually set,
  // using their API bookmaker keys (e.g. "paddypower", "williamhill"), not display names.
  // Otherwise regions=uk already filters to UK-licensed bookmakers.
  if (process.env.UK_BOOKMAKERS && process.env.UK_BOOKMAKERS.trim()) {
    params.set("bookmakers", process.env.UK_BOOKMAKERS.trim());
  }

  const res = await fetch(`${API_BASE}/sports/${sportKey}/odds?${params}`);
  if (!res.ok) throw new Error(`Odds API error: ${res.status} ${await res.text()}`);
  return res.json();
}

function analyzeEvents(events) {
  return events.map((event) => {
    const outcomesByName = {};

    for (const book of event.bookmakers || []) {
      const h2h = book.markets?.find((m) => m.key === "h2h");
      if (!h2h) continue;
      for (const outcome of h2h.outcomes) {
        if (!outcomesByName[outcome.name]) outcomesByName[outcome.name] = [];
        outcomesByName[outcome.name].push({ bookmaker: book.title, price: outcome.price });
      }
    }

    const analysis = Object.entries(outcomesByName).map(([name, prices]) => {
      const best = prices.reduce((a, b) => (b.price > a.price ? b : a));
      const impliedProbs = prices.map((p) => 1 / p.price);
      const consensusProb = impliedProbs.reduce((a, b) => a + b, 0) / impliedProbs.length;
      const bestImpliedProb = 1 / best.price;
      const edgePercent = ((consensusProb - bestImpliedProb) / consensusProb) * 100;

      return {
        outcome: name,
        bestOdds: best.price,
        bestBookmaker: best.bookmaker,
        consensusImpliedProb: +consensusProb.toFixed(4),
        edgePercent: +edgePercent.toFixed(2),
        allPrices: prices,
      };
    });

    return {
      id: event.id,
      sportKey: event.sport_key,
      commenceTime: event.commence_time,
      homeTeam: event.home_team,
      awayTeam: event.away_team,
      analysis,
    };
  });
}

module.exports = { fetchOdds, analyzeEvents };
