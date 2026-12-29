const { fetchOdds, analyzeEvents } = require("../../lib/oddsClient.js");

module.exports = async (req, res) => {
  try {
    const { sport } = req.query;
    const raw = await fetchOdds(sport || "soccer_epl");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(200).json(analyzeEvents(raw));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
