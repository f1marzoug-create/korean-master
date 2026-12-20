# Deploy KOREAN MASTER

The site is plain static files: `index.html` at the root, no build step. Any static host serves it as is.

## GitHub Pages (chosen free host)

The GitHub connector in Instinct is **read-only** (issues and pull requests only): it cannot create a repository, upload files or enable Pages. Use one of these:

### A. With a device approval (no password or token in chat)
1. Ask GitHub for a code:
   `curl -s -X POST https://github.com/login/device/code -H "Accept: application/json" -d "client_id=178c6fc778ccc68e1d6a&scope=public_repo"`
   It returns `device_code` and `user_code`.
2. The user opens https://github.com/login/device, signs in, types the `user_code` and presses **Authorize**.
3. Poll for the token:
   `curl -s -X POST https://github.com/login/oauth/access_token -H "Accept: application/json" -d "client_id=178c6fc778ccc68e1d6a&device_code=<device_code>&grant_type=urn:ietf:params:oauth:grant-type:device_code"`
   `error=authorization_pending` means not yet; `access_token` means done. The code lives 15 minutes.
4. With the token (never printed):
   - `POST https://api.github.com/user/repos` body `{"name":"korean-master","private":false}`
   - `git init -b main && git add -A && git commit -m "KOREAN MASTER v1" && git push https://x-access-token:$TOKEN@github.com/<owner>/korean-master.git main`
   - `POST https://api.github.com/repos/<owner>/korean-master/pages` body `{"source":{"branch":"main","path":"/"}}`
5. Live at `https://<owner>.github.io/korean-master/`. The first build takes a minute; check `GET /repos/<owner>/korean-master/pages` until `status` is `built`, then open it in a browser at phone width and confirm the landing screen renders.

### B. In the GitHub web UI
Create a public repository, upload the contents of this folder (index.html at the root), then Settings → Pages → Source: `main` / `/ (root)`.

## Surge (alternative)
`npx surge@latest ./ korean-master.surge.sh` needs `SURGE_TOKEN`; the token has to be created by the account owner with `surge tokens add --domain korean-master.surge.sh -m "Instinct"`.

## After deploying
- Open the URL at 390x844, check: landing hero + «ابدأ الآن», age picker, home's six tiles, one lesson, one game, the privacy page.
- Confirm the service worker registers (offline works after the first load).
