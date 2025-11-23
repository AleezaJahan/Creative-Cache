# 🚀 Deploy Your Full Project NOW!

## Your Code is Ready!
GitHub Repo: https://github.com/AleezaJahan/hackwestern
Branch: `aleeza`

---

## Step 1: Deploy Backend (5 minutes)

### Click This Link to Deploy to Render:

**👉 https://render.com/deploy**

Then:
1. Click **"New +"** → **"Web Service"**
2. Click **"Connect account"** → Select **GitHub**
3. Find repository: **`AleezaJahan/hackwestern`**
4. Click **"Connect"**
5. Configure:
   ```
   Name: alarm-backend
   Branch: aleeza
   Root Directory: (leave empty or type "hackwestern")
   Build Command: pip install -r requirements.txt
   Start Command: uvicorn main:app --host 0.0.0.0 --port $PORT
   Plan: Free
   ```
6. Click **"Create Web Service"**
7. Wait ~5 minutes (watch logs)
8. **COPY THE URL** shown at top (e.g., `https://alarm-backend-xyz.onrender.com`)

---

## Step 2: Update & Deploy Frontend (2 minutes)

Open terminal and run:

```bash
cd /Users/aleezajahan/hackwestern-alarm/my-app

# Replace URL below with YOUR Render URL from Step 1!
echo "NEXT_PUBLIC_BACKEND_URL=https://alarm-backend-xyz.onrender.com" > .env.local

# Deploy
vercel --prod --yes
```

---

## Step 3: Done! 🎉

**Your deployed link:** The URL Vercel gives you (e.g., `https://my-app.vercel.app`)

This link works on:
- ✅ Any phone (iPhone, Android)
- ✅ Any computer
- ✅ Any tablet
- ✅ Anywhere in the world!

---

## Features That Work:

✅ Alarm clock with time setting
✅ Face detection via webcam
✅ "Hey look at me!" nagging when you look away
✅ Snooze counter with angry character
✅ Voice wave visualization
✅ Backend API connected
✅ All animations and effects

---

## Test It:

1. Open your Vercel URL on your phone
2. Set an alarm for 1 minute from now
3. When it rings, allow camera access
4. Watch it detect your face
5. Look away and hear it yell at you!

---

## Troubleshooting:

**Render deployment failed?**
- Make sure you selected branch: `aleeza`
- Check build logs in Render dashboard
- Try deploying again

**Backend URL not working?**
- Test it in browser: `https://your-backend.onrender.com/health`
- Should show: `{"status": "ok"}`
- Wait 30 seconds for first request (free tier wakes up)

**Frontend shows errors?**
- Make sure `.env.local` has correct backend URL
- Redeploy frontend: `vercel --prod --yes`
- Check browser console for errors

---

## Optional: Add API Keys

For voice generation and AI roasting (optional):

1. Go to Render dashboard → Your service → Environment
2. Add these variables:
   ```
   ELEVENLABS_API_KEY = (get from https://elevenlabs.io)
   GEMINI_API_KEY = (get from https://makersuite.google.com/app/apikey)
   VAPI_API_KEY = (get from https://vapi.ai)
   ```
3. Save and wait for auto-redeploy

---

## What Happens Without API Keys?

The app still works! You get:
- ✅ Face detection
- ✅ "Hey look at me!" feature
- ✅ All UI animations
- ⚠️ No AI-generated roasts (shows fallback messages)
- ⚠️ No ElevenLabs voice (uses browser text-to-speech)

---

## Summary:

1. **Deploy backend** → Render (5 min)
2. **Copy backend URL** → From Render dashboard
3. **Update frontend** → `echo "NEXT_PUBLIC_BACKEND_URL=..." > .env.local`
4. **Deploy frontend** → `vercel --prod --yes`
5. **Share link** → Use your Vercel URL!

**Cost:** $0 (100% free!)
**Time:** ~10 minutes total
**Works on:** Any device with internet & camera

---

Ready to deploy? Start with Step 1 above! 🚀
