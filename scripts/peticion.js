const url = "http://localhost:3000/partidas";

// 1. Registrar partida de Emilio
const crear = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jugador: "Emilio" })
});
console.log("POST crear partida:", await crear.json());

// 2. Consultar todas las partidas
const todas = await fetch(url);
console.log("GET todas:", await todas.json());

// 3. Intentar jugar en la partida 2 (ya está FINALIZADA, debe marcar error)
const finalizada = await fetch(url + "/2", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ numero: 3 })
});
console.log("PATCH partida finalizada:", await finalizada.json());

// 4. Jugar en la partida 1 (el número secreto de Carlos es 7)
const intento1 = await fetch(url + "/1", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ numero: 5 })
});
console.log("PATCH intento 1 (5):", await intento1.json());

const intento2 = await fetch(url + "/1", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ numero: 7 })
});
console.log("PATCH intento 2 (7 - gana):", await intento2.json());