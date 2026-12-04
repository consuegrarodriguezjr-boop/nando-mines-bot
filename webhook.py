def do_POST(self):
    try:
        length = int(self.headers.get("Content-Length", 0))
        update = json.loads(self.rfile.read(length))
        message = update.get("message", {})
        chat = message.get("chat", {})
        chat_id = chat.get("id")

        if chat_id and TOKEN:
            if message.get("photo"):
                cells = random.sample(range(1, 26), 3)
                suggestions = [
                    f"{'ABCDE'[(n-1) % 5]}{(n-1)//5 + 1}"
                    for n in cells
                ]
                reply = (
                    "📸 ¡Captura recibida!\n\n"
                    "🎯 Tres sugerencias aleatorias:\n"
                    + ", ".join(suggestions)
                    + "\n\n⚠️ No son casillas seguras "
                    "ni predicen dónde están las minas."
                )
            else:
                reply = (
                    "¡Hola! 👋 Envíame una captura "
                    "de tu tablero Mines 5x5 para recibir "
                    "tres sugerencias aleatorias."
                )

            send_message(chat_id, reply)

        self.send_response(200)
        self.end_headers()
        self.wfile.write(b"OK")

    except Exception:
        self.send_response(200)
        self.end_headers()
        self.wfile.write(b"OK")
