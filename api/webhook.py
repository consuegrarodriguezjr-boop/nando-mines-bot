import json
import os
import random
import urllib.request
from http.server import BaseHTTPRequestHandler

TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "")

def send_message(chat_id, message):
url = f"https://api.telegram.org/bot{TOKEN}/sendMessage"
data = json.dumps({
"chat_id": chat_id,
"text": message
}).encode("utf-8")

req = urllib.request.Request(
    url, data=data,
    headers={"Content-Type": "application/json"}
)
urllib.request.urlopen(req, timeout=10)
class handler(BaseHTTPRequestHandler):
def do_GET(self):
self.send_response(200)
self.end_headers()
self.wfile.write(b"Bot activo")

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
