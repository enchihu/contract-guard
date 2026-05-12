# Contract Guard

AI-powered contract analyzer for freelancers. Paste any contract → get plain-English risk breakdown.

## Project Structure

```
contract-guard/
├── index.html                    # Frontend
├── netlify.toml                  # Netlify config
├── netlify/
│   └── functions/
│       └── analyze.js            # Serverless proxy (protects API key)
└── README.md
```

## Deploy to Netlify (5 minutes)

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "init"
git remote add origin https://github.com/YOUR_USERNAME/contract-guard.git
git push -u origin main
```

### 2. Connect to Netlify
- Go to netlify.com → "Add new site" → "Import from Git"
- Select your repo
- Build settings: leave blank (static site)
- Click Deploy

### 3. Add your API Key (IMPORTANT — never put this in code)
- In Netlify dashboard → Site settings → Environment variables
- Add: `OPENAI_API_KEY` = your key

### 4. Set a spending limit on OpenAI
- openai.com → Settings → Billing → Usage limits
- Set hard limit to $5 for testing

### Done! Your site is live.

## Local Development

Install Netlify CLI:
```bash
npm install -g netlify-cli
```

Create `.env` file (DO NOT commit this):
```
OPENAI_API_KEY=sk-...
```

Run locally:
```bash
netlify dev
```

Open http://localhost:8888
