# 🚀 Complete Project Deployment - ONE LINK That Works!

## Goal
Get a single deployed link where the FULL project works (frontend + backend + face detection + voice)

---

## Super Simple Deploy (15 minutes, Web UI only!)

### Step 1: Deploy Backend to Render (5 min)

1. Go to **https://render.com** and sign up (free!)

2. Click **"New +"** → **"Web Service"**

3. Choose **"Build and deploy from a Git repository"**
   - If asked, connect your GitHub account
   - Or select **"Public Git repository"** and paste your repo URL

4. Configure the service:
   ```
   Name: alarm-backend
   Region: Oregon (US West) or closest to you
   Branch: main
   Root Directory: hackwestern
   Runtime: Python 3
   Build Command: pip install -r requirements.txt
   Start Command: uvicorn main:app --host 0.0.0.0 --port $PORT
   Instance Type: Free
   ```

5. Click **"Create Web Service"**

6. Wait ~5 minutes for deployment (watch the logs)

7. **Copy your backend URL** from the top of the page:
   - Will look like: `https://alarm-backend-abc123.onrender.com`

### Step 2: Deploy Frontend to Vercel (3 min)

Now that backend is deployed, update frontend and deploy:

```bash
# Navigate to frontend
cd /Users/aleezajahan/hackwestern-alarm/my-app

# Update environment variable with YOUR backend URL
echo "NEXT_PUBLIC_BACKEND_URL=https://alarm-backend-abc123.onrender.com" > .env.local

# Deploy to Vercel
vercel --prod --yes
```

**Copy the Vercel URL** that's shown (e.g., `https://my-app.vercel.app`)

### Step 3: Test on Any Device! 📱

Visit your Vercel URL on **any phone or computer**:
- Works on iPhone, Android, laptops, tablets
- Face detection works with camera
- Backend API connected
- All features working!

---

## What's Deployed:

✅ **Backend (Python FastAPI)**
- Alarm trigger API
- Excuse analysis
- Voice generation (when API keys added)
- VAPI integration
- Running 24/7 on Render

✅ **Frontend (Next.js)**
- Alarm UI with face detection
- Webcam monitoring
- "Hey look at me!" feature
- Animated character
- Running 24/7 on Vercel

---

## Alternative: Deploy Backend Without Git

If you don't want to use Git:

1. **Zip the hackwestern folder:**
   ```bash
   cd /Users/aleezajahan/hackwestern-alarm
   zip -r backend.zip hackwestern/
   ```

2. **Upload to Render:**
   - Go to https://render.com
   - New Web Service → "Deploy an existing image or directory"
   - Upload `backend.zip`
   - Same settings as above

---

## Add API Keys Later (Optional)

Your app works WITHOUT API keys! But for full features:

1. Go to your Render dashboard
2. Click on "alarm-backend" service
3. Go to "Environment" tab
4. Add these variables:

```
ELEVENLABS_API_KEY = your_key (get from https://elevenlabs.io)
ELEVENLABS_VOICE_ID = your_voice_id
GEMINI_API_KEY = your_key (get from https://makersuite.google.com/app/apikey)
VAPI_API_KEY = your_key (get from https://vapi.ai)
PORT = 8000
```

5. Click "Save Changes"
6. Wait for auto-redeploy

---

## Troubleshooting

**Backend deployment failed?**
- Check build logs in Render dashboard
- Make sure `requirements.txt` is in `hackwestern/` folder
- Try deploying again

**Frontend can't connect to backend?**
- Test backend URL in browser: `https://your-backend.onrender.com/health`
- Should return JSON with `{"status": "ok"}`
- Make sure you updated `.env.local` with correct URL
- Redeploy frontend after updating env variable

**Face detection not working?**
- Must use HTTPS (Vercel provides this automatically)
- Allow camera permissions in browser
- Works best in good lighting

**Backend is slow?**
- Render free tier "spins down" after inactivity
- First request takes ~30 seconds to wake up
- Subsequent requests are fast
- Upgrade to paid tier ($7/month) for always-on

---

## Your Deployed URLs

After deployment, you'll have:

**Frontend (Main App):**
`https://your-app.vercel.app` ← **This is your main link to share!**

**Backend (API):**
`https://alarm-backend.onrender.com` ← (Used by frontend)

**Test Endpoints:**
- Health: `https://alarm-backend.onrender.com/health`
- Docs: `https://alarm-backend.onrender.com/docs`

---

## Cost

Everything is **100% FREE**:
- ✅ Render: Free 750 hours/month
- ✅ Vercel: Free unlimited for personal projects
- ✅ No credit card required

---

## Quick Deploy Checklist

- [ ] Sign up for Render (https://render.com)
- [ ] Create Web Service on Render
- [ ] Configure: Python, pip install, uvicorn command
- [ ] Wait for deployment (~5 min)
- [ ] Copy backend URL
- [ ] Update my-app/.env.local with backend URL
- [ ] Run `vercel --prod --yes`
- [ ] Get final Vercel URL
- [ ] Test on phone!
- [ ] Share with friends! 🎉

---

## Next: Add to Home Screen (iOS/Android)

Make it feel like a real app:

**iPhone:**
1. Open your Vercel URL in Safari
2. Tap Share button
3. "Add to Home Screen"
4. Now it's an app icon!

**Android:**
1. Open your Vercel URL in Chrome
2. Menu → "Add to Home Screen"
3. Now it's an app icon!

---

**Need help?** Check the logs in Render dashboard or Vercel dashboard!
