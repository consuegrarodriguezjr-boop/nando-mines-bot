module.exports = async function handler(req, res) {
if (req.method === "GET") {
return res.status(200).send("BOT ACTIVO");
}

if (req.method !== "POST") {
return res.status(405).send("Método no permitido");
}

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
console.error("Falta TELEGRAM_BOT_TOKEN");
return res.status(500).send("Falta configurar el token");
}

try {
const update = req.body || {};
const message = update.message;
const chatId = message ? message.chat.id : null;

if (chatId) {
  let reply;

  if (message.photo) {
    const cells = Array.from({ length: 25 }, (_, i) => i + 1);

    for (let i = cells.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cells[i], cells[j]] = [cells[j], cells[i]];
    }

    const suggestions = cells.slice(0, 3).map(function(n) {
      const column = "ABCDE"[(n - 1) % 5];
      const row = Math.floor((n - 1) / 5) + 1;
      return column + row;
    });

    reply =
      "📸 ¡Captura recibida!\n\n" +
      "🎯 Tres sugerencias aleatorias:\n" +
      suggestions.join(", ") +
      "\n\n⚠️ Son sugerencias aleatorias, no casillas seguras ni predicciones.";
  } else {
    reply =
      "¡Hola! 👋 Soy Nando Mines 5x5.\n\n" +
      "Envíame una captura de Mines para recibir tres sugerencias aleatorias.\n\n" +
      "⚠️ No puedo detectar minas ocultas ni garantizar resultados.";
  }

  const telegramResponse = await fetch(
    "https://api.telegram.org/bot" + token + "/sendMessage",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: reply
      })
    }
  );

  if (!telegramResponse.ok) {
    console.error("Error de Telegram:", await telegramResponse.text());
  }
}

return res.status(200).json({ ok: true });
} catch (error) {
console.error("Error del webhook:", error);
return res.status(200).json({ ok: true });
}
};
