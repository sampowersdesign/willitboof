# Will It Boof? 🔥

The internet's most important harm-reduction search engine.

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Add your Anthropic API key
```bash
cp .env.example .env
```
Then edit `.env` and replace `your_api_key_here` with your actual key from https://console.anthropic.com

### 3. Run the server
```bash
npm start
```

Open http://localhost:3000 in your browser.

---

## Deploying to the web

### Railway (easiest)
1. Push this folder to a GitHub repo
2. Go to https://railway.app and create a new project from your repo
3. Add `ANTHROPIC_API_KEY` as an environment variable in Railway's settings
4. Deploy — Railway auto-detects Node.js and runs `npm start`

### Render
1. Push to GitHub
2. Create a new Web Service at https://render.com
3. Add `ANTHROPIC_API_KEY` as an environment variable
4. Build command: `npm install` / Start command: `node server.js`

### Fly.io / Heroku / any Node host
Same pattern — set the `ANTHROPIC_API_KEY` env var and run `npm start`.

---

## Project structure
```
willitboof/
├── server.js          # Express backend — proxies Anthropic API calls
├── public/
│   └── index.html     # Frontend — all CSS, HTML, JS in one file
├── .env               # Your API key (never commit this)
├── .env.example       # Template
├── .gitignore         # Ignores node_modules and .env
└── package.json
```

---

*For entertainment & harm reduction purposes only. Not medical advice.*
