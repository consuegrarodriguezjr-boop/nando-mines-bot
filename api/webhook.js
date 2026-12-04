module.exports = async function handler(req, res) {
if (req.method === "GET") {
return res.status(200).send("BOT ACTIVO");
}

if (req.method !== "POST") {
return res.status(405).send("Método no permitido");
}

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
return res.status(500).send("Falta configurar el token");
}

try {
const update = typeof req.body === "string"
? JSON.parse(req.body)
: req.body;

const message = update && update.message;
const chatId = message && message.chat && message.chat.id;

if (chatId) {
  let reply;

  if (message.photo) {
    const cells = Array.from({ length: 25 }, (_, i) => i + 1);

    for (let i = cells.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cells[i], cells[j]] = [cells[j], cells[i]];
    }

    const suggestions = cells.slice(0, 3).map(n =>
      `${"ABCDE"[(n - 1) % 5]}${Math.floor((n - 1) / 5) + 1}`
    );

    reply =
      "📸 ¡Captura recibida!\n\n" +
      "🎯 Tres sugerencias aleatorias:\n" +
      suggestions.join(", ") +
      "\n\n⚠️ No son casillas seguras ni predicen dónde están las minas.";
  } else {
    reply =
      "¡Hola! 👋 Soy Nando Mines 5x5.\n\n" +
      "Envíame una captura de Mines para recibir tres sugerencias aleatorias.\n\n" +
      "⚠️ No puedo detectar minas ocultas ni garantizar resultados.";
  }

  const response = await fetch(
   tId = message && message.chat && message.chat.id;

i
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: reply
      })
    }
  );

  if (!response.ok) {
    console.error("Error enviando mensaje a Telegram:", await response.text());
  }
}

return res.status(200).json({ ok: true });
} catch (error) {
console.error("Error del webhook:", error);
return res.status(200).json({ ok: true });
}
};
