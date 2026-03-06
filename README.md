# Resume Portfolio (React + Flask)

A modern, recruiter-focused resume portfolio with animated UI and Python backend APIs.

## Features

- Single-page React portfolio layout (Hero, About, Services, Skills, Experience, Education, Projects, Contact CTA)
- Neon dark theme with interactive hover effects
- Backend-driven content from Flask APIs
- Contact form endpoint storing messages locally
- Additional static pages: `hobbies.html` and `contacts.html`

## Tech Stack

- Frontend: `HTML`, `CSS`, `JavaScript`, `React` (CDN), `Babel` (browser JSX)
- Backend: `Python`, `Flask`
- Data/API: `JSON`, REST endpoints

## Project Structure

- `index.html` - React entry page
- `js/app.jsx` - Main portfolio UI and API integration
- `css/style.css` - Theme, layout, animation, and hover styling
- `contacts.html` - Contact page
- `hobbies.html` - Hobbies page
- `backend/app.py` - Flask server and API routes
- `backend/data.py` - Portfolio data source
- `requirements.txt` - Python dependencies

## Run Locally

### 1) Start backend

```powershell
cd "c:\Program Files\Project\AK\resume"
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python backend/app.py
```

Backend URL: `http://127.0.0.1:5000`

### 2) Start frontend

Open a second terminal:

```powershell
cd "c:\Program Files\Project\AK\resume"
python -m http.server 5500
```

Frontend URL: `http://127.0.0.1:5500/index.html`

## API Endpoints

- `GET /api/health`
- `GET /api/profile`
- `GET /api/skills`
- `GET /api/projects`
- `GET /api/highlights`
- `GET /api/stats`
- `GET /api/testimonials`
- `GET /api/dashboard`
- `POST /api/contact`

## Customization

- Update portfolio content in `backend/data.py`
- Update UI behavior and sections in `js/app.jsx`
- Update colors and animations in `css/style.css`