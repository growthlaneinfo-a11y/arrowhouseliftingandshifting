# ARROW House Shifting and Lifting

## Local development

Run the backend:

```bash
cd backend
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/uvicorn server:app --host 127.0.0.1 --port 8000
```

Run the frontend in another terminal:

```bash
cd frontend
npm install --legacy-peer-deps
npm start
```

Open `http://localhost:3000`.

The frontend sends contact form submissions to `http://localhost:8000/api/contact` by default. For deployment, set `REACT_APP_BACKEND_URL` to the deployed backend URL before building the frontend.

## Production build

```bash
cd frontend
npm run build
```

The built frontend will be in `frontend/build`.
