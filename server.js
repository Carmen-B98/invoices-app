const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/api/invoices", (req, res) => {
  const invoices = [
    { id: 1, number: "INV-001", date: "2024-01-10", total: "250.00" },
    { id: 2, number: "INV-002", date: "2024-02-05", total: "480.00" }
  ];

  res.json(invoices);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/proxy/invoices", (req, res) => {
  const invoices = [
    { id: 1, number: "INV-001", date: "2024-01-10", total: "250.00" },
    { id: 2, number: "INV-002", date: "2024-02-05", total: "480.00" }
  ];

  res.set("Content-Type", "application/json");
  res.send(JSON.stringify(invoices));
});

