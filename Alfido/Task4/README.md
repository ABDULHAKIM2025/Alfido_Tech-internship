# Simple To‑Do List (Task 4)

A minimal to-do list app built with HTML, CSS and JavaScript. Users can add tasks and remove them.

Files:
- `index.html` — App UI
- `styles.css` — Styles
- `app.js` — Adds/removes tasks and handles input behavior

How to run:
- Option A: Open `d:\Alfido\Task4\index.html` directly in your browser.
- Option B: Serve with a simple local server (recommended for consistent behavior):

PowerShell example (runs a temporary server on port 8000):

```powershell
# from inside d:\Alfido\Task4
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Notes:
- Type a task and press Enter or click Add.
- Click the ✖ button to remove a task.
- This is intentionally small and dependency-free. You can extend it with localStorage persistence or editing tasks.
