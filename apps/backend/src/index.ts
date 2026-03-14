import cors from "cors";
import express from "express";
import { prisma } from "@dojo-manager/db";

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/dojos", async (_req, res) => {
  try {
    const dojos = await prisma.dojo.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
    });
    res.json(dojos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/dojos", async (req, res) => {
  try {
    const { name, city, country } = req.body ?? {};
    if (!name) {
      return res.status(400).json({ error: "name is required" });
    }

    const dojo = await prisma.dojo.create({
      data: { name, city, country },
    });

    res.status(201).json(dojo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend Dojo Manager in ascolto su http://localhost:${port}`);
});

