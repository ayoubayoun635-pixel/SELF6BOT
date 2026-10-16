# vcbot

Kay-khlli account f voice channel 24/7.

## 1. Local (test)

```bash
npm install
cp .env.example .env     # o 3mmer TOKEN, GUILD_ID, CHANNEL_ID
npm start
```

L-IDs: f Discord > Settings > Advanced > 7ell Developer Mode, men be3d clic droit 3la server / voice channel > Copy ID.

## 2. GitHub

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/USERNAME/vcbot.git
git push -u origin main
```

**Mohim:** `.env` kayn f `.gitignore`, ma tرفعهch l GitHub. L-token ma khasso ybqa f l-code walo.
Dir l-repo **Private**.

## 3. Railway

1. railway.app > New Project > Deploy from GitHub repo > khtar `vcbot`.
2. F tab **Variables** zid:
   - `TOKEN`
   - `GUILD_ID`
   - `CHANNEL_ID`
3. Railway kay-detecti `npm start` wa7do. Chouf **Deployments > Logs**: khassk tchouf `Logged in as ...` o `Connected l VC`.

## Remarks

- Login men IP jdid (Railway) mumkin ykhlli Discord y-demandi verification wla ydir logout l-token. Ila w9e3 had chi, jib token jdid.
- Ila tbeddlat l-password dyal l-account, l-token kaytbeddel o khassk t-updater l-Variable.
