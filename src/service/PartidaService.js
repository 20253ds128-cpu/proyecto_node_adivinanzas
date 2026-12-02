import { Router } from "express";

const PartidasRouter = Router();

const partidas = [
  {
    id: 1,
    jugador: "Carlos",
    numeroSecreto: 7,
    intentos: 0,
    estado: "EN_CURSO",
    ganado: false,
  },
  {
    id: 2,
    jugador: "Ana",
    numeroSecreto: 3,
    intentos: 2,
    estado: "FINALIZADA",
    ganado: true,
  },
];

let contadorId = 2;

// 1. Registrar una nueva partida (POST /partidas)
PartidasRouter.post("/", (req, res) => {
  const { jugador } = req.body;

  if (jugador == undefined || jugador.trim() === "") {
    return res
      .status(400)
      .json({ error: "El nombre del jugador es obligatorio" });
  }

  contadorId = contadorId + 1;
  // Genera un número aleatorio entre 1 y 10
  const numeroAleatorio = Math.floor(Math.random() * 10) + 1;

  const nuevaPartida = {
    id: contadorId,
    jugador: jugador,
    numeroSecreto: numeroAleatorio,
    intentos: 0,
    estado: "EN_CURSO",
    ganado: false,
  };

  partidas.push(nuevaPartida);

  res.status(201).json({
    message: "Partida registrada correctamente",
    partida: nuevaPartida,
  });
});

// 2. Consultar todas las partidas (GET /partidas)
PartidasRouter.get("/", (req, res) => {
  res.status(200).json(partidas);
});

// 3. Adivinar número (PATCH /partidas/:id)
PartidasRouter.patch("/:id", (req, res) => {
  const id = req.params.id;
  const { numero } = req.body;

  if (numero === undefined) {
    return res.status(400).json({ error: "El numero es obligatorio" });
  }

  if (numero < 1 || numero > 10) {
    return res.status(400).json({ error: "El numero debe estar entre 1 y 10" });
  }

  const partida = partidas.find((partida) => partida.id === parseInt(id));

  if (!partida) {
    return res.status(404).json({ error: "Partida no encontrada" });
  }

  if (partida.estado === "FINALIZADA") {
    return res
      .status(400)
      .json({ error: "No se puede jugar en una partida finalizada" });
  }

  partida.intentos = partida.intentos + 1;

  if (numero === partida.numeroSecreto) {
    partida.estado = "FINALIZADA";
    partida.ganado = true;
    return res.status(200).json({
      message: "¡Felicidades! Adivinaste el número secreto",
      partida: partida,
    });
  }

  if (numero < partida.numeroSecreto) {
    return res.status(200).json({
      message: "El número secreto es mayor",
      intentos: partida.intentos,
    });
  } else {
    return res.status(200).json({
      message: "El número secreto es menor",
      intentos: partida.intentos,
    });
  }
});

export default PartidasRouter;
