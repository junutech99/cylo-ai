# CYLO AI — Think Beyond Limits

A premium, responsive AI chat website. No login or signup is required. Chat history is stored in this browser using localStorage.

## Requirements
- A Mac/Windows computer
- Node.js 18 or newer
- An OpenAI API key (API billing is separate from a ChatGPT subscription)

## Run on your computer
1. Extract the ZIP file.
2. Open the `cylo-ai` folder in VS Code.
3. Open Terminal in VS Code (`Terminal` → `New Terminal`).
4. Run:
   ```bash
   npm install
   ```
5. Make a copy of `.env.example` and name the copy `.env`.
6. Open `.env` and replace `put_your_secret_api_key_here` with your API key. Do not share this key or put it in `app.js` or `index.html`.
7. Run:
   ```bash
   npm start
   ```
8. Open `http://localhost:3000` in Chrome.

## Important
- Without an API key the interface opens, but AI replies will not work.
- Do not upload the `.env` file to GitHub.
- This is the first working foundation. Voice, image generation, PDF analysis, cloud sync, and deployment need additional integrations.
- Chat history stays in this browser only. There is no account or cloud backup yet.
