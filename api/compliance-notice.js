module.exports = (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.status(200).json({
    notice:
      "18+. Odds shown are for licensed UK operators only. Affiliate links must go " +
      "to Gambling Commission-licensed brands. OddsView UK may earn a commission " +
      "when you click through to a bookmaker. When the fun stops, stop. Gambling " +
      "can be addictive — please play responsibly. If you need support, visit " +
      "GamCare (gamcare.org.uk), BeGambleAware (begambleaware.org), or " +
      "self-exclude via GAMSTOP (gamstop.co.uk).",
  });
};
