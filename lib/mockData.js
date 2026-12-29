// Bundled sample payload shaped like The Odds API's response, so the server
// runs without an API key for local dev/demo purposes.
module.exports.mockOdds = [
  {
    id: "evt_1",
    sport_key: "soccer_epl",
    commence_time: new Date(Date.now() + 2 * 3600 * 1000).toISOString(),
    home_team: "Arsenal",
    away_team: "Chelsea",
    bookmakers: [
      { title: "Bet365", markets: [{ key: "h2h", outcomes: [{ name: "Arsenal", price: 2.1 }, { name: "Chelsea", price: 3.6 }, { name: "Draw", price: 3.3 }] }] },
      { title: "Sky Bet", markets: [{ key: "h2h", outcomes: [{ name: "Arsenal", price: 2.05 }, { name: "Chelsea", price: 3.75 }, { name: "Draw", price: 3.25 }] }] },
      { title: "Paddy Power", markets: [{ key: "h2h", outcomes: [{ name: "Arsenal", price: 2.15 }, { name: "Chelsea", price: 3.5 }, { name: "Draw", price: 3.4 }] }] },
      { title: "William Hill", markets: [{ key: "h2h", outcomes: [{ name: "Arsenal", price: 2.0 }, { name: "Chelsea", price: 3.8 }, { name: "Draw", price: 3.3 }] }] },
    ],
  },
  {
    id: "evt_2",
    sport_key: "soccer_epl",
    commence_time: new Date(Date.now() + 26 * 3600 * 1000).toISOString(),
    home_team: "Man City",
    away_team: "Liverpool",
    bookmakers: [
      { title: "Bet365", markets: [{ key: "h2h", outcomes: [{ name: "Man City", price: 1.95 }, { name: "Liverpool", price: 4.0 }, { name: "Draw", price: 3.75 }] }] },
      { title: "Sky Bet", markets: [{ key: "h2h", outcomes: [{ name: "Man City", price: 1.9 }, { name: "Liverpool", price: 4.2 }, { name: "Draw", price: 3.8 }] }] },
      { title: "Betfair", markets: [{ key: "h2h", outcomes: [{ name: "Man City", price: 1.92 }, { name: "Liverpool", price: 4.1 }, { name: "Draw", price: 3.9 }] }] },
      { title: "William Hill", markets: [{ key: "h2h", outcomes: [{ name: "Man City", price: 1.88 }, { name: "Liverpool", price: 3.9 }, { name: "Draw", price: 3.7 }] }] },
    ],
  },
];
