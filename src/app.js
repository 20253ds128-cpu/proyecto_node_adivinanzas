import express from "express";
import cors from "cors";
import PartidasRouter from "./service/PartidaService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API de juego de adivinanzas funcionando");
});

app.use("/partidas", PartidasRouter);

export default app;
