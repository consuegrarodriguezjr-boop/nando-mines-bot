export default async function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).send("BOT ACTIVO");
  }

  return res.status(200).send("TELEGRAM WEBHOOK RECIBIDO");
}
