# 🚀 Complete Setup Guide - Resume AI Platform

## Prerequisites Check

Before starting, verify you have:
- ✅ Node.js installed (check: `node --version` should be v14+)
- ✅ npm installed (check: `npm --version` should be v6+)
- ✅ Git installed (optional, for version control)
- ✅ A code editor (VS Code, WebStorm, etc.)

---

## ⚡ Quick Start (5 minutes)

### Terminal 1: Start Backend

```bash
cd backend
npm install
npm start
```

Expected: Server running on http://localhost:5000

### Terminal 2: Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Expected: Frontend open at http://localhost:5173

**Done!** Open http://localhost:5173 in your browser.

---

## 📋 Detailed Step-by-Step Setup

### Step 1: Extract Project Files

```bash
# If you have a zip file
unzip resume-ai-platform.zip
cd resume-ai-platform

# Or if using git
git clone <your-repo-url>
cd resume-ai-platform
```

### Step 2: Backend Setup

```bash
# Open first terminal/command prompt
cd resume-ai-platform/backend

# Install all dependencies listed in package.json
npm install

# This will take 1-2 minutes and install:
# - express (web server)
# - multer (file upload handler)
# - cors (cross-origin support)
# - dotenv (environment variables)
# - axios (HTTP client)
# - nodemon (auto-restart on changes)
```

**Verify installation:**
```bash
# Check if node_modules folder exists
ls node_modules
# or on Windows: dir node_modules

# Check installed packages
npm list
```

### Step 3: Create Backend .env File

The `.env` file should already exist, but verify it has:

```bash
# backend/.env
PORT=5000
FRONTEND_URL=http://localhost:5173

# Add these when ready to integrate AI APIs
# OPENAI_API_KEY=your_key_here
# HUGGINGFACE_API_KEY=your_key_here
```

### Step 4: Start Backend Server

```bash
# From backend folder
npm start

# You should see:
# ✅ Server running on http://localhost:5000
# 📝 Resume upload endpoint: POST http://localhost:5000/api/upload
# 🧪 Test endpoint: GET http://localhost:5000/api/test
```

**Keep this terminal open!** Backend needs to keep running.

### Step 5: Frontend Setup (New Terminal)

```bash
# Open a NEW terminal/command prompt window
# Make sure you're in the project root: resume-ai-platform

cd frontend

# Install dependencies
npm install

# This will take 1-2 minutes and install:
# - react (UI framework)
# - react-dom (React for web)
# - react-router-dom (navigation)
# - axios (HTTP client)
# - vite (build tool)
```

### Step 6: Verify Backend Connection

Before starting frontend, test if backend is working:

```bash
# In a third terminal, test the backend
curl http://localhost:5000/api/test

# You should get:
# {"message":"Backend is running successfully!"}
```

If this works, you're ready!

### Step 7: Start Frontend Development Server

```bash
# From frontend folder
npm run dev

# You should see:
# VITE v4.3.9  ready in xxx ms
# ➜  Local:   http://localhost:5173/
# ➜  Press h to show help
```

### Step 8: Open in Browser

Open http://localhost:5173 in your browser
- You should see the home page
- Navigation should work
- No errors in console (F12)

---

## ✅ Verification Checklist

After setup, verify everything:

- [ ] Backend server running on localhost:5000
- [ ] Frontend server running on localhost:5173
- [ ] Can access http://localhost:5173 in browser
- [ ] Homepage loads without errors
- [ ] Navigation links work (Home, Upload Resume)
- [ ] Upload page shows file input
- [ ] Browser console (F12) has no red errors
- [ ] Backend console shows requests when you interact with frontend

---

## 🎯 First Test: Upload a Resume

1. Go to http://localhost:5173
2. Click "Get Started" or "Upload Resume" button
3. Select a PDF file from your computer
4. Click "Upload & Analyze"
5. Should see results with sample skills and careers

If this works, your setup is complete! ✅

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot GET /"
**Solution:**
- Make sure you're accessing http://localhost:5173 (not :5000)
- Frontend might still be installing. Wait for "ready in XXX ms"
- Check that frontend terminal shows no errors

### Issue: "Backend is not running"
**Solution:**
```bash
# Make sure backend server is started
cd backend
npm start

# Check it's running with
curl http://localhost:5000/api/test
```

### Issue: "Port 5000 already in use"
**Solution:**
```bash
# Find and kill process on port 5000

# macOS/Linux:
lsof -ti:5000 | xargs kill -9

# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Issue: "npm: command not found"
**Solution:**
- Node.js not installed
- Download from https://nodejs.org
- Restart terminal after installation
- Check with `node --version`

### Issue: "File upload fails"
**Solution:**
- File must be PDF format
- File size must be under 5MB
- Check backend console for specific error
- Check browser console (F12 → Console tab)

### Issue: "dependencies not found" error
**Solution:**
```bash
# Run npm install again in both folders
cd backend
npm install

cd ../frontend
npm install
```

---

## 🔧 Development Setup

### Using VS Code (Recommended)

1. Open VS Code
2. File → Open Folder → select `resume-ai-platform`
3. Click "Trust folder" if prompted
4. Open integrated terminal (Ctrl + `)
5. Split terminal for frontend and backend

### Using Command Prompt/Terminal

Keep 2 terminals open:
- Terminal 1: `cd backend && npm start`
- Terminal 2: `cd frontend && npm run dev`

### Using Git for Team

```bash
# Initialize if not already done
git init

# Add all files
git add .

# First commit
git commit -m "Initial project setup"

# Create and push to repository
git branch -M main
git remote add origin <your-github-repo>
git push -u origin main
```

---

## 📂 Important Files & Their Purpose

### Backend

```
backend/
├── server.js              ← Main Express app (START HERE)
├── .env                   ← Configuration (PORT, API keys)
├── package.json           ← Dependencies list
├── routes/
│   └── resumeRoutes.js    ← API endpoints
├── controllers/
│   └── resumeController.js← Logic for handling requests
├── services/
│   └── aiService.js       ← AI API integration (placeholder)
└── uploads/               ← Uploaded PDF files stored here
```

### Frontend

```
frontend/
├── src/
│   ├── App.jsx            ← Main component with routing
│   ├── main.jsx           ← Entry point
│   ├── index.css          ← Global styles
│   ├── pages/             ← Full pages
│   │   ├── Home.jsx
│   │   ├── Upload.jsx
│   │   └── Results.jsx
│   ├── components/        ← Reusable components
│   │   ├── ResumeUpload.jsx
│   │   └── ResultCard.jsx
│   └── services/
│       └── api.js         ← Backend API calls
├── index.html             ← HTML entry point
└── package.json           ← Dependencies list
```

---

## 🎓 Next Steps After Setup

1. **Understand the Code**
   - Read comments in each file
   - Trace how data flows from frontend to backend
   - Review the project structure in README.md

2. **Test All Features**
   - Upload different PDFs
   - Try edge cases (large files, non-PDFs)
   - Check error handling

3. **Modify Code**
   - Change home page text
   - Modify styling (index.css)
   - Add new features

4. **Team Development**
   - Create feature branches
   - Make pull requests
   - Review each other's code

5. **Integrate Real AI API**
   - Get API key (OpenAI, Hugging Face, etc.)
   - Update aiService.js
   - Test with real AI

---

## 📚 Useful Commands

### Backend

```bash
# Start server (auto-restart on changes)
npm start

# Or for development
npm run dev

# Stop server
Ctrl + C
```

### Frontend

```bash
# Start development server (auto-reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Stop server
Ctrl + C
```

### General

```bash
# Check installed Node.js version
node --version

# Check installed npm version
npm --version

# View all installed packages
npm list

# Update all packages
npm update

# Clear npm cache
npm cache clean --force
```

---

## 🌐 API Testing

### Using curl (command line)

```bash
# Test if backend is running
curl http://localhost:5000/api/test

# Expected response:
# {"message":"Backend is running successfully!"}
```

### Using Postman (GUI Tool)

1. Download Postman from https://postman.com
2. Create new request
3. Method: POST
4. URL: http://localhost:5000/api/upload
5. Body: form-data with "resume" field
6. Select PDF file
7. Send
8. View response

### Using Browser Console

```javascript
// Open http://localhost:5173
// Press F12 → Console tab

// Test backend connection
fetch('http://localhost:5000/api/test')
  .then(r => r.json())
  .then(d => console.log(d))
```

---

## 🚀 Performance Tips

- Keep both servers running for best experience
- Use browser DevTools (F12) to debug
- Check Network tab to see API calls
- Check Console tab for JavaScript errors
- Restart servers if they hang

---

## 📞 Getting Help

1. **Check the README.md** for project overview
2. **Read code comments** - they explain everything
3. **Check browser console** (F12 → Console)
4. **Check backend logs** - error messages are printed
5. **Check Network tab** (F12 → Network) for API issues
6. **Ask team members** - collaborative learning!

---

**You're all set! 🎉 Happy coding!**

For any issues, refer to the troubleshooting section in README.md