# How to Deploy Infolytics to GitHub Pages

**Plain-English walkthrough — no prior GitHub experience needed**

---

## What you need before starting

- A GitHub account (create one free at github.com if you don't have one)
- Your GitHub username (likely: ojohnsonolanrewaju)
- About 10 minutes

---

## PART 1 — Create the repository on GitHub (do this in your browser)

1. Go to **github.com** and sign in
2. Click the **+** button in the top-right corner → click **New repository**
3. Fill in the form:
   - **Repository name:** type `infolytics`
   - **Visibility:** make sure **Public** is selected (required for free Pages)
   - Leave everything else alone — do NOT tick any of the "Initialize" options
4. Click the green **Create repository** button
5. GitHub shows a page with setup instructions — **leave this tab open**

---

## PART 2 — Get a Personal Access Token (your GitHub "password" for the terminal)

GitHub no longer accepts your normal password in the terminal. You need a token instead. Do this once and save it somewhere safe.

1. On GitHub, click your profile picture (top right) → **Settings**
2. Scroll all the way down the left sidebar → click **Developer settings**
3. Click **Personal access tokens** → **Tokens (classic)**
4. Click **Generate new token** → **Generate new token (classic)**
5. Give it a name like `my-deploy-token`
6. Set expiration to **No expiration** (or 1 year if you prefer)
7. Tick the checkbox next to **repo** (that's all you need)
8. Scroll down and click **Generate token**
9. **COPY the token immediately** — GitHub only shows it once. Paste it in a notes app or password manager.

Your token looks like: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

---

## PART 3 — Push your files to GitHub (run in Claude Code terminal)

You can run all of these commands directly in the Claude Code chat by typing `! ` before the command, or I can run them for you — just ask.

Run these one at a time, in order:

```
! cd C:\Users\X\.local\bin\infolytics && git init
```

```
! cd C:\Users\X\.local\bin\infolytics && git add .
```

```
! cd C:\Users\X\.local\bin\infolytics && git commit -m "Initial Infolytics website"
```

Replace `YOUR_REPO_URL` below with the URL from the GitHub page you left open in Part 1:

```
! cd C:\Users\X\.local\bin\infolytics && git remote add origin https://github.com/ojohnsonolanrewaju/infolytics.git
```

```
! cd C:\Users\X\.local\bin\infolytics && git branch -M main
```

```
! cd C:\Users\X\.local\bin\infolytics && git push -u origin main
```

When it asks for your **username**: type your GitHub username  
When it asks for your **password**: paste the token from Part 2 (not your GitHub password)

---

## PART 4 — Turn on GitHub Pages (do this in your browser)

1. Go to your repo: **github.com/ojohnsonolanrewaju/infolytics**
2. Click the **Settings** tab (near the top of the page)
3. In the left sidebar, click **Pages**
4. Under "Source", choose **Deploy from a branch**
5. Set Branch to **main** and folder to **/ (root)**
6. Click **Save**

---

## PART 5 — Visit your live site

Wait about 60 seconds, then go to:

**https://ojohnsonolanrewaju.github.io/infolytics**

That's your live website. Done.

---

## How to update the site in the future

Any time you change a file, just run these 3 commands (I can do this for you):

```
! cd C:\Users\X\.local\bin\infolytics && git add .
! cd C:\Users\X\.local\bin\infolytics && git commit -m "brief description of what changed"
! cd C:\Users\X\.local\bin\infolytics && git push
```

The site updates live within about 30 seconds.

---

## Reminder: wire up the contact form after deploying

Once the site is live, you need a Formspree account for the contact form to actually send you emails:

1. Go to **formspree.io** → create a free account
2. Click **New Form** → give it a name → it gives you an ID like `xrgvopkj`
3. Tell me the ID and I'll update the one line in main.js for you
4. Then run the 3 update commands above to push the change

---

*Saved: 2026-06-04 · Infolytics Tech Hub Limited*
