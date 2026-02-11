from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3
import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

app = Flask(__name__)
CORS(app)

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


# ---------- DATABASE ----------
def get_db():
    return sqlite3.connect("data.db")


def init_db():
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            text TEXT
        )
    """)

    conn.commit()
    conn.close()


init_db()


# ---------- TEST ----------
@app.route("/")
def home():
    return "Flask Backend Running with DB + AI"


# ---------- SAVE ----------
@app.route("/api/save", methods=["POST"])
def save_message():
    text = request.json.get("text")

    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("INSERT INTO messages (text) VALUES (?)", (text,))
    conn.commit()
    conn.close()

    return jsonify({"status": "saved"})


# ---------- GET ----------
@app.route("/api/messages")
def get_messages():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM messages")
    rows = cursor.fetchall()
    conn.close()

    return jsonify(rows)


# ---------- AI CHAT ----------
@app.route("/chat", methods=["POST"])
def chat():
    user_msg = request.json.get("message")

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "You are a helpful assistant for local business support."},
            {"role": "user", "content": user_msg}
        ]
    )

    return jsonify({"reply": response.choices[0].message.content})


if __name__ == "__main__":
    app.run(debug=True)
