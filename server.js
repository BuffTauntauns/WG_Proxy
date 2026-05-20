global.fetch = fetch;

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const NC_URL = "https://nx96022.your-storageshare.de/remote.php/dav/files/Services/wg_app/data/putzplan.json";

const AUTH =
  "Basic " +
  Buffer.from("Services:8brXx-ZyENq-cqtaF-zBeGC-BGDLL").toString("base64");

app.get("/data", async (req, res) => {
  const r = await fetch(NC_URL, {
    headers: { Authorization: AUTH },
  });
  res.send(await r.text());
});

app.put("/data", async (req, res) => {
  const r = await fetch(NC_URL, {
    method: "PUT",
    headers: {
      Authorization: AUTH,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(req.body, null, 2),
  });

  console.log("PUT STATUS:", r.status);

  res.sendStatus(200);
});

app.listen(3000, () => console.log("läuft auf :3000"));