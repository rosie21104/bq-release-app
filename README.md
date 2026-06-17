# BigQuery Release Notes App

A lightweight **Flask** web application that fetches the latest BigQuery release notes from Google’s Atom feed, displays them in a beautiful dark‑theme UI, and lets you tweet any selected update.

---

## ✨ Features

- **Fetch live release notes** from `https://docs.cloud.google.com/feeds/bigquery-release-notes.xml`.
- **Refresh button** with a spinner to manually reload the feed.
- **Select a note** to view its full content.
- **Tweet a note** directly via Twitter’s *intent* URL.
- Simple, **vanilla HTML/CSS/JS** – no front‑end frameworks required.
- Fully **container‑ready** – can be deployed to any Python‑compatible host.

---

## 🛠️ Tech Stack

- **Backend**: Python 3.11+, Flask 3.x
- **Frontend**: Plain HTML, CSS (glass‑morphism dark theme), vanilla JavaScript
- **Data source**: BigQuery release‑notes Atom XML feed

---

## 📦 Installation

```bash
# Clone the repo (replace with your own URL if you forked it)
git clone https://github.com/<your‑username>/<Rosie>-event-talks-app.git
cd <Rosie>-event-talks-app

# Create a virtual environment
python3 -m venv venv
source venv/bin/activate   # on Windows use `venv\Scripts\activate`

# Install dependencies
pip install -r requirements.txt
```

---

## ▶️ Running the App locally

```bash
# Ensure the virtual environment is active
source venv/bin/activate

# Start the development server (debug mode)
python app.py
```

Open your browser and navigate to `http://localhost:5000`. You should see the **BigQuery Release Notes** page with a refresh button.

---

## 📚 How it works

### Server side (`app.py`)
1. **`fetch_release_notes()`** – uses `requests` to GET the XML feed, parses each `<entry>` with `xml.etree.ElementTree`, extracts `title`, `content`, and `updated`, sorts newest‑first, and returns a list of dictionaries.
2. **Routes**:
   - `GET /` – renders `templates/index.html`.
   - `GET /api/notes` – returns JSON `{ "success": true, "notes": [...] }` or an error payload.
3. **Running** – `app.run(host='0.0.0.0', port=5000, debug=True)` enables hot‑reloading during development.

### Client side (`static/main.js`)
1. On page load and on **Refresh** click, it calls `fetch('/api/notes')`.
2. Shows a spinner while waiting.
3. Populates the `<ul id="notesList">` with note titles.
4. Clicking a note fills the hidden tweet panel with the note’s title + content and reveals the **Tweet** button.
5. Clicking **Tweet** opens `https://twitter.com/intent/tweet?text=…` in a new tab.

---

## 📂 Project structure
```
bq_release_app/
├─ app.py                 # Flask server & API
├─ requirements.txt       # Python deps
├─ .gitignore
├─ README.md              # <-- this file
├─ templates/
│  └─ index.html         # HTML skeleton
└─ static/
   ├─ style.css          # Dark glass‑morphism UI + spinner
   └─ main.js            # AJAX, UI logic, tweet handling
```

---

## 🚀 Deploying to a cloud platform (optional)
The app is completely self‑contained; most PaaS services that support Python (e.g., **Render**, **Heroku**, **Google Cloud Run**, **Fly.io**) can run it directly. Just set the `PORT` environment variable (Flask already reads it) and install the `requirements.txt`.

---

## 📝 License

This project is released under the **MIT License** – feel free to copy, modify, and share.

---

## 🙋‍♀️ Contact & Contributions

- Open an issue or submit a pull request on the GitHub repo.
- For questions, reach out via GitHub Discussions or tweet @your‑handle.

Enjoy building with Flask! 🚀
