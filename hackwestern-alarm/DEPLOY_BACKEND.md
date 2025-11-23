# Deploy Backend to Railway (Free!) 🚂

## Quick Setup (5 minutes)

### Step 1: Login to Railway

Open a new terminal and run:
```bash
railway login
```

This will open your browser to login/signup (it's free!)

### Step 2: Deploy

```bash
cd /Users/aleezajahan/hackwestern-alarm/hackwestern
railway init
railway up
```

### Step 3: Add Environment Variables (Optional)

The backend works without API keys, but for full features:

1. Go to https://railway.app/dashboard
2. Click on your project
3. Go to "Variables" tab
4. Add these (optional):

```
ELEVENLABS_API_KEY=your_key_here
ELEVENLABS_VOICE_ID=your_voice_id_here
GEMINI_API_KEY=your_key_here
VAPI_API_KEY=your_key_here
VAPI_ASSISTANT_ID=your_assistant_id_here
PORT=8000
```

### Step 4: Generate Public URL

```bash
railway domain
```

Copy the URL (e.g., `https://your-app.up.railway.app`)

### Step 5: Update Frontend

```bash
cd /Users/aleezajahan/hackwestern-alarm/my-app
echo "NEXT_PUBLIC_BACKEND_URL=https://your-app.up.railway.app" > .env.local
```

Replace `your-app.up.railway.app` with your actual Railway URL!

### Step 6: Redeploy Frontend

```bash
vercel --prod --yes
```

Done! Your app now works on any phone! 📱

---

## Alternative: Quick Deploy via Railway Dashboard

If CLI doesn't work:

1. Go to https://railway.app/
2. Click "New Project" → "Deploy from GitHub repo"
3. Connect your GitHub and select the `hackwestern` folder
4. Add environment variables in dashboard
5. Railway auto-deploys!

---

## Even Easier: Use Render (Alternative to Railway)

### Quick Deploy Button:

1. Go to https://render.com/
2. Click "New" → "Web Service"
3. Connect GitHub repo
4. Settings:
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Environment**: Python 3
5. Add environment variables (optional)
6. Click "Create Web Service"

Render gives you a URL like: `https://your-app.onrender.com`

---

## Test Your Backend

Once deployed, test it:

```bash
curl https://your-backend-url.com/health
```

Should return:
```json
{
  "status": "ok",
  "services": {...}
}
```

---

## Update Your Frontend

```bash
cd /Users/aleezajahan/hackwestern-alarm/my-app

# Update environment variable
echo "NEXT_PUBLIC_BACKEND_URL=https://your-backend-url.com" > .env.local

# Redeploy
vercel --prod --yes
```

Your new URL will work on any phone! 🎉

---

## Troubleshooting

**Railway/Render not deploying?**
- Check `requirements.txt` exists
- Make sure `main.py` is in root of `hackwestern/` folder
- Check build logs in dashboard

**Backend returning errors?**
- Check environment variables are set
- View logs in Railway/Render dashboard
- Test health endpoint first

**Frontend can't connect?**
- Make sure backend URL starts with `https://`
- Check CORS is enabled (already configured in `main.py`)
- Test backend URL in browser first

---

## Cost

Both Railway and Render have **FREE tiers**:
- Railway: 500 hours/month free
- Render: 750 hours/month free

Perfect for this project! 💰
