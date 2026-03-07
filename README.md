ب# AI-Powered Resume Screening and Career Recommendation Platform

## 📌 Project Overview

This is a full-stack web application that uses AI to analyze resumes, extract key skills, and recommend suitable career paths. Built as a B.Tech CSE (AI & ML) mini project.

**Key Features:**
- Upload resume as PDF
- AI-powered skill detection
- Career recommendations based on analysis
- Clean, modular project structure
- Team-friendly codebase

---

## 🛠️ Tech Stack

### Frontend
- **React** (v18.2.0) - UI framework
- **Vite** - Fast build tool
- **Axios** - HTTP client
- **React Router** - Page navigation
- **CSS3** - Styling

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **Multer** - File upload handling
- **CORS** - Cross-origin requests
- **Axios** - HTTP requests

### Database (Optional)
- MongoDB - For storing resume history (optional)

---

## 📁 Project Structure

```
resume-ai-platform/
│
├── frontend/                      # React Vite application
│   ├── src/
│   │   ├── components/
│   │   │   ├── ResumeUpload.jsx   # File upload form component
│   │   │   └── ResultCard.jsx     # Results display component
│   │   ├── pages/
│   │   │   ├── Home.jsx           # Home/landing page
│   │   │   ├── Upload.jsx         # Resume upload page
│   │   │   └── Results.jsx        # Analysis results page
│   │   ├── services/
│   │   │   └── api.js             # Axios API calls to backend
│   │   ├── App.jsx                # Main app component with routing
│   │   ├── main.jsx               # React entry point
│   │   └── index.css              # Global styles
│   ├── index.html                 # HTML entry point
│   ├── vite.config.js             # Vite configuration
│   └── package.json               # Dependencies
│
├── backend/                       # Express.js application
│   ├── routes/
│   │   └── resumeRoutes.js        # API route definitions
│   ├── controllers/
│   │   └── resumeController.js    # Route handlers
│   ├── services/
│   │   └── aiService.js           # AI API integration (placeholder)
│   ├── uploads/                   # Uploaded resume files
│   ├── server.js                  # Express server setup
│   ├── .env                       # Environment variables
│   └── package.json               # Dependencies
│
└── README.md                      # This file
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)
- Git (for version control)

### Installation Steps

#### Step 1: Clone or Download the Project
```bash
# If using git
git clone <repository-url>
cd resume-ai-platform

# Or if downloaded as zip
unzip resume-ai-platform.zip
cd resume-ai-platform
```

#### Step 2: Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file (already included, but verify it has)
# PORT=5000

# Start backend server
npm start
# or for development with auto-reload
npm run dev
```

**Expected output:**
```
✅ Server running on http://localhost:5000
📝 Resume upload endpoint: POST http://localhost:5000/api/upload
🧪 Test endpoint: GET http://localhost:5000/api/test
```

#### Step 3: Setup Frontend (in a new terminal)

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Expected output:**
```
  VITE v4.3.9  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Press h to show help
```

**Frontend URL:** http://localhost:5173

---

## 📖 How to Use

1. **Open the Application**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:5000

2. **Navigate to Upload Page**
   - Click "Upload Resume" or "Get Started" button
   - Select a PDF file from your computer
   - Click "Upload & Analyze"

3. **View Results**
   - See detected skills
   - View career recommendations
   - Read analysis summary

4. **Next Steps**
   - Analyze another resume
   - Return home
   - Save results

---

## 🔗 API Endpoints

### Test Backend Connection
```
GET /api/test
Response: { message: "Backend is running successfully!" }
```

### Upload and Analyze Resume
```
POST /api/upload
Content-Type: multipart/form-data
Body: { resume: <PDF_FILE> }

Response:
{
  "success": true,
  "message": "Resume analyzed successfully",
  "data": {
    "skills": ["Python", "JavaScript", ...],
    "careers": ["Full Stack Developer", ...],
    "summary": "...",
    "matchScore": 85
  },
  "fileName": "1234567890-resume.pdf"
}
```

---

## 🤖 AI Integration (Future Work)

Currently, the backend returns mock data. To integrate with real AI APIs:

### For OpenAI API:
1. Get API key from https://platform.openai.com
2. Add to `.env`: `OPENAI_API_KEY=your_key_here`
3. Update `backend/services/aiService.js` with real API call

### For Hugging Face:
1. Get API key from https://huggingface.co
2. Add to `.env`: `HUGGINGFACE_API_KEY=your_key_here`
3. Update `aiService.js` with Hugging Face endpoint

### For Google Cloud AI:
1. Setup Google Cloud project
2. Add credentials to `.env`
3. Update `aiService.js` accordingly

---

## 👥 Team Collaboration Guide

### Git Workflow (Recommended)
```bash
# Each team member works on different features
git branch feature/your-feature-name
git checkout feature/your-feature-name

# Make changes and commit
git add .
git commit -m "Add your feature description"

# Push to remote
git push origin feature/your-feature-name

# Create Pull Request on GitHub for review
```

### Folder Responsibilities (Suggested)
- **Team Member 1**: Frontend pages and components
- **Team Member 2**: Backend API routes and controllers
- **Team Member 3**: AI service integration and documentation
- **Team Member 4**: Testing, debugging, and deployment

### Communication
- Use GitHub Issues for bug tracking
- Use Pull Requests for code review
- Keep code comments clear and updated
- Test before pushing changes

---

## 🧪 Testing

### Test Backend
```bash
curl http://localhost:5000/api/test
# Should return: {"message":"Backend is running successfully!"}
```

### Test File Upload
Use the frontend interface or Postman:
```bash
# Using curl
curl -X POST http://localhost:5000/api/upload \
  -F "resume=@path/to/resume.pdf"
```

### Test Frontend
- Visit http://localhost:5173
- Navigate through all pages
- Try uploading a test PDF
- Check console for errors

---

## 🐛 Troubleshooting

### "Backend connection failed"
- Ensure backend server is running on localhost:5000
- Check if port 5000 is available
- Verify CORS is enabled in server.js

### "ENOENT: no such file or directory"
- Run `npm install` in backend and frontend folders
- Check that all folders exist (uploads/, routes/, etc.)

### "File upload fails"
- Ensure file is PDF format
- File size must be < 5MB
- Check multer configuration in resumeRoutes.js

### "Results not showing"
- Check browser console for errors (F12)
- Verify sessionStorage has data (devtools → Storage)
- Check backend response in Network tab

### Port Already in Use
```bash
# Kill process on port 5000 (macOS/Linux)
lsof -ti:5000 | xargs kill -9

# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Windows - use Task Manager or:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

---

## 📚 Learning Resources

### Frontend
- React: https://react.dev
- React Router: https://reactrouter.com
- Axios: https://axios-http.com
- Vite: https://vitejs.dev

### Backend
- Express.js: https://expressjs.com
- Multer: https://github.com/expressjs/multer
- Node.js: https://nodejs.org

### AI & ML
- OpenAI API: https://platform.openai.com
- Hugging Face: https://huggingface.co
- TensorFlow.js: https://www.tensorflow.org/js

---

## 📝 Code Style Guide

### Naming Conventions
- **Components**: PascalCase (ResumeUpload.jsx)
- **Functions**: camelCase (handleUpload)
- **Variables**: camelCase (selectedFile)
- **Constants**: UPPER_SNAKE_CASE (API_URL)

### Comment Format
```javascript
/**
 * Function description
 * @param {Type} paramName - param description
 * @returns {Type} - return description
 */
```

### Folder Structure
- Keep related files together
- Separate concerns (controllers, services, routes)
- Use index.js for exports if needed

---

## 🔒 Security Notes

- Never commit API keys to GitHub (use .env)
- Validate file uploads on both frontend and backend
- Sanitize user input
- Use HTTPS in production
- Don't expose sensitive data in console.log

---

## 🚀 Deployment (Future)

### Frontend Deployment (Vercel/Netlify)
```bash
npm run build
# Deploy 'dist' folder
```

### Backend Deployment (Heroku/Railway)
```bash
# Add Procfile
# Deploy using platform CLI
```

---

## 📄 License

This project is for educational purposes as part of B.Tech CSE (AI & ML) curriculum.

---

## 👨‍💻 Authors

Built by: [Your Team Name]
- Team Member 1
- Team Member 2
- Team Member 3
- Team Member 4

---

## ❓ FAQ

**Q: Can I use my own resume?**
A: Yes! Upload any PDF resume (max 5MB). Currently returns mock data.

**Q: How long does analysis take?**
A: Currently instant. With real AI API, may take 5-30 seconds.

**Q: Are resumes stored?**
A: Currently no. Files are processed and deleted. Implement storage if needed.

**Q: Can I integrate multiple AI APIs?**
A: Yes! Modify aiService.js to support multiple providers.

**Q: How do I add database storage?**
A: Install mongoose, add MongoDB connection, save results to DB.

---

## 📞 Support

For issues or questions:
- Check this README
- Review code comments
- Check browser console errors (F12)
- Review backend logs
- Ask on team chat

---

**Happy Coding! 🎉**
