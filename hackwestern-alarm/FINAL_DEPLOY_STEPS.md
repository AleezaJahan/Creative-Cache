# 🎯 FINAL DEPLOYMENT STEPS

## You're Almost There! Follow These Exact Steps:

### Step 1: Deploy Backend (2 clicks!)

**Option A: One-Click Deploy (Easiest)**
1. Open this link: **https://github.com/AleezaJahan/hackwestern/tree/aleeza**
2. Click the **"Deploy to Render"** button in the README
3. Sign up/login to Render (free)
4. Click "Create Web Service"
5. Wait 5 minutes for deployment
6. **COPY YOUR URL** (shows at top, like: `https://alarm-backend-xyz.onrender.com`)

**Option B: Manual Deploy**
1. Go to **https://render.com**
2. Sign up (free, use GitHub login)
3. Click **"New +"** → **"Web Service"**
4. **"Build and deploy from a Git repository"**
5. Connect GitHub → Select `AleezaJahan/hackwestern`
6. Click **"Connect"**
7. Fill in:
   ```
   Name: alarm-backend
   Branch: aleeza
   Root Directory: (leave blank)
   Build Command: pip install -r requirements.txt
   Start Command: uvicorn main:app --host 0.0.0.0 --port $PORT
   Instance Type: Free
   ```
8. Click **"Create Web Service"**
9. Wait ~5 minutes
10. **COPY YOUR URL** from the top

---

### Step 2: Update Frontend (30 seconds)

Open terminal and paste these commands (replace with YOUR Render URL!):

```bash
cd /Users/aleezajahan/hackwestern-alarm/my-app

# REPLACE the URL below with your Render URL from Step 1!
echo "NEXT_PUBLIC_BACKEND_URL=https://YOUR-RENDER-URL.onrender.com" > .env.local

# Deploy
vercel --prod --yes
```

---

### Step 3: Get Your Final Link! 🎉

After Vercel finishes, it will show your URL like:
```
✓ Production: https://my-6k1ua8k1k-aleezajahans-projects.vercel.app
```

**This is your final deployed link!**

---

## Test Your Deployment:

### 1. Test Backend:
Open this in browser (replace with YOUR Render URL):
```
https://your-render-url.onrender.com/health
```

Should show:
```json
{"status":"ok","services":{...}}
```

### 2. Test Frontend:
Open your Vercel URL on your phone:
1. Set an alarm for 1 minute
2. Allow camera access
3. Watch it detect your face!
4. Look away and hear it yell!

---

## Quick Reference:

**Your Backend:** (from Render)
`https://alarm-backend-xyz.onrender.com`

**Your Frontend:** (from Vercel)
`https://my-6k1ua8k1k-aleezajahans-projects.vercel.app`

**Share this link:** The Vercel URL (frontend) - it has everything!

---

## Troubleshooting:

**Backend URL returns 404?**
- Wait 30 seconds (free tier wakes up)
- Check Render logs for errors
- Make sure it says "Live" in Render dashboard

**Frontend can't connect?**
- Verify `.env.local` has correct backend URL
- Must start with `https://`
- Redeploy frontend after changing env

**Face detection not working?**
- Must be HTTPS (Vercel provides this)
- Allow camera permissions
- Try different browser

---

## Cost Breakdown:

- Backend (Render): **$0/month** (Free 750 hours)
- Frontend (Vercel): **$0/month** (Free unlimited)
- Total: **$0/month** 🎉

---

## Next Steps After Deploy:

1. **Add to Phone Home Screen:**
   - iPhone: Safari → Share → Add to Home Screen
   - Android: Chrome → Menu → Add to Home Screen

2. **Share with Friends:**
   - Just send them your Vercel URL!
   - Works on any device

3. **Add API Keys (Optional):**
   - Go to Render dashboard → Environment
   - Add ElevenLabs, Gemini, VAPI keys
   - For better voice and AI features

---

## Ready?

Start with **Step 1** above! The whole process takes less than 10 minutes.

**Your GitHub repo:** https://github.com/AleezaJahan/hackwestern/tree/aleeza
**Render signup:** https://render.com
**Current frontend:** https://my-6k1ua8k1k-aleezajahans-projects.vercel.app (needs backend URL update)

Let's deploy! 🚀
