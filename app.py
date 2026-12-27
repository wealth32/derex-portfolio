import ctypes
import json
import os
import re
import threading
from datetime import datetime, timezone
from pathlib import Path

from flask import Flask, jsonify, redirect, render_template, request, url_for

app = Flask(__name__)


def show_local_message_popup(record):
  if os.name != "nt":
      app.logger.info(
          "New portfolio message from %s <%s>: %s",
          record["name"],
          record["email"],
          record["message"],
      )
      return

  popup_text = (
      f"From: {record['name']} <{record['email']}>\n\n"
      f"{record['message'][:1500]}"
  )
  try:
      ctypes.windll.user32.MessageBoxW(None, popup_text, "New portfolio message", 0x40)
  except OSError:
      app.logger.exception("Could not display the new-message Windows popup.")

@app.route("/")
def home():
  return render_template("index.html")

@app.route("/about")
def about():
  return render_template("about.html")

@app.route("/projects")
def projects():
  return render_template("projects.html")

@app.route("/skills")
def skills():
  return render_template("skills.html")

@app.route("/contact")
def contact():
  return render_template("contact.html")


@app.route("/health")
def health():
  return jsonify({"status": "ok"})


@app.route("/api/contact", methods=["POST"])
def receive_contact():
  if os.environ.get("CONTACT_FORM_ENABLED", "true").lower() != "true":
      return jsonify({
          "success": False,
          "error": "The hosted contact form is not enabled. Please contact me through WhatsApp.",
      }), 503

  data = request.get_json(silent=True)
  if not isinstance(data, dict):
      return jsonify({"success": False, "error": "Invalid JSON request."}), 400

  name = data.get("name")
  email = data.get("email")
  message = data.get("message")
  if not all(isinstance(value, str) for value in (name, email, message)):
      return jsonify({"success": False, "error": "Name, email and message must be text."}), 400

  name = name.strip()
  email = email.strip()
  message = message.strip()

  if not name or not email or not message:
      return jsonify({"success": False, "error": "Name, email and message are required."}), 400

  if len(name) > 100 or len(email) > 254 or len(message) > 5000:
      return jsonify({"success": False, "error": "One or more fields are too long."}), 400

  if not re.fullmatch(
      r"[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@"
      r"[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?"
      r"(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+",
      email,
  ):
      return jsonify({"success": False, "error": "Please enter a valid email address."}), 400

  record = {
      "name": name,
      "email": email,
      "message": message,
      "received_at": datetime.now(timezone.utc).isoformat(),
  }

  log_directory = Path(app.instance_path)
  log_directory.mkdir(parents=True, exist_ok=True)
  with (log_directory / "contact_messages.jsonl").open("a", encoding="utf-8") as log:
      log.write(json.dumps(record, ensure_ascii=False) + "\n")

  threading.Thread(
      target=show_local_message_popup,
      args=(record,),
      daemon=True,
  ).start()

  return jsonify({"success": True, "message": "Message received on this server."}), 201


@app.route('/index.html')
def old_index():
    return redirect(url_for('home'), code=301)


@app.route('/projects.html')
def old_projects():
    return redirect(url_for('projects'), code=301)


@app.route('/about.html')
def old_about():
    return redirect(url_for('about'), code=301)


@app.route('/skills.html')
def old_skills():
    return redirect(url_for('skills'), code=301)


@app.route('/contact.html')
def old_contact():
    return redirect(url_for('contact'), code=301)


if __name__ == '__main__':
    app.run(debug=os.environ.get("FLASK_DEBUG") == "1")