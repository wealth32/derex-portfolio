# DEREX PORTFOLIO V10

A futuristic, responsive developer portfolio built with plain HTML, CSS and JavaScript.

## Run

Requires Python 3.9 or newer and the Flask server; opening the HTML directly will not submit messages.

From the project folder in PowerShell:

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
```

Open `http://127.0.0.1:5000`. Submissions trigger a Windows popup on the laptop running the server and are saved to `instance/contact_messages.jsonl`. Keep the server running to receive popups.

This app is a Flask application, not a static site. GitHub Pages cannot run Flask or show notifications on your laptop. The local contact form is disabled in the Render deployment because a hosted server cannot display popups on your laptop; use the WhatsApp link on the site for public enquiries. To accept hosted form submissions, configure a real email provider or persistent message store first.

## Customize

1. Change the name/title in `index.html`.
2. Replace the sample project cards with your real projects.
3. Contact form submissions appear on the laptop running the local Flask server.
4. Update the stack, metrics and contact copy.
5. Add your own social links if desired.

## V10 features

- Cinematic loading screen
- Interactive starfield background
- Mouse-follow glow
- Futuristic orbit hero
- Responsive navigation
- Scroll reveal animations
- Animated statistics
- Project showcase
- Technology stack section
- Terminal-style identity panel
- Contact form displays submissions on the local Windows server and saves a local copy
- Mobile responsive layout
- No external JavaScript libraries required

## Multi-page V10 upgrade
- `index.html` Home
- `about.html` About
- `projects.html` Projects
- `skills.html` Stack
- `contact.html` Contact
- WhatsApp: `09158021488` via `https://wa.me/2349158021488`

Contact messages submitted while running locally are displayed on your laptop and saved in `instance/contact_messages.jsonl`. The public Render deployment disables form submission until a durable delivery method is configured.
