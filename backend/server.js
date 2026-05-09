
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());

app.get("/dashboard", (req, res) => {
  const subscriptions = [
    {
      name: "Netflix",
      monthly: 15.99,
      cheaper: "Netflix Basic",
      unused: false,
      increase: false,
      cancel: "https://www.netflix.com/cancelplan"
    },
    {
      name: "Spotify",
      monthly: 10.99,
      cheaper: "Spotify Family Plan",
      unused: false,
      increase: true,
      cancel: "https://www.spotify.com/account"
    },
    {
      name: "Hulu",
      monthly: 18.99,
      cheaper: "Disney Bundle",
      unused: true,
      increase: false,
      cancel: "https://help.hulu.com"
    }
  ];

  const monthlyTotal = subscriptions
    .reduce((acc, sub) => acc + sub.monthly, 0)
    .toFixed(2);

  const yearlyTotal = (monthlyTotal * 12).toFixed(2);

  res.json({
    subscriptions,
    monthlyTotal,
    yearlyTotal,
    aiAdvice: [
      "You may have too many streaming services.",
      "Family plans may save money.",
      "One subscription may increase soon.",
      "Unused subscriptions can waste money."
    ]
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
