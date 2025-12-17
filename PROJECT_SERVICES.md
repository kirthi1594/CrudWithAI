# 🏗️ CrudWithAI - Services Overview

## 📋 **What Runs for This Project**

This is a **4-service full-stack application** with AI-powered task classification:

### **🖥️ Service Architecture**

| Service           | Technology        | Port  | Purpose             | Status |
| ----------------- | ----------------- | ----- | ------------------- | ------ |
| **Frontend**      | Next.js (React)   | 3000  | User Interface      | 🟢     |
| **Backend**       | Node.js + Express | 5000  | API Server          | 🟢     |
| **AI Service**    | Python + Flask    | 7000  | Task Classification | 🟢     |
| **Database**      | MongoDB           | 27017 | Data Storage        | 🟢     |
| **Docker Engine** | Docker Desktop    | -     | Container Runtime   | 🟢     |

---

## 🔄 **Service Dependencies & Flow**

```mermaid
graph TD
    A[User Browser] --> B[Frontend :3000]
    B --> C[Backend API :5000]
    C --> D[MongoDB :27017]
    C --> E[AI Service :7000]
    E --> F[Gemini AI API]
    D --> G[Data Storage]

    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fff3e0
    style E fill:#fce4ec
    style F fill:#ffebee
```

---

## 🚀 **Individual Services Breakdown**

### **1. Frontend Service (Next.js)**

- **Port:** 3000
- **URL:** http://localhost:3000
- **Technology:** React + Next.js 14
- **Features:**
  - Task creation, editing, deletion
  - Dashboard view
  - Login functionality
  - Responsive UI with Tailwind CSS
  - API integration with backend

### **2. Backend Service (Node.js/Express)**

- **Port:** 5000
- **URL:** http://localhost:5000
- **Technology:** Node.js + Express + MongoDB
- **API Endpoints:**
  - `GET /api/tasks` - Get all tasks
  - `POST /api/tasks` - Create new task
  - `PUT /api/tasks/:id` - Update task
  - `DELETE /api/tasks/:id` - Delete task
  - `POST /api/tasks/classify` - AI classification

### **3. AI Service (Python/Flask)**

- **Port:** 7000
- **URL:** http://localhost:7000
- **Technology:** Python + Flask + Google Gemini AI
- **AI Features:**
  - Task priority classification (high/medium/low)
  - Task status prediction (todo/progress/done)
  - Heuristic-based and AI-enhanced classification

### **4. Database (MongoDB)**

- **Port:** 27017
- **Connection:** mongodb://admin:admin123@127.0.0.1:27017/project?authSource=admin
- **Technology:** MongoDB 6
- **Collections:**
  - `tasks` - Store task data
  - User authentication data

---

## 🌐 **Network Communication**

### **Frontend → Backend**

```javascript
// API calls from frontend
const API_BASE = "http://localhost:5000";
// - Task CRUD operations
// - AI classification requests
```

### **Backend → AI Service**

```javascript
// Backend configuration
AI_SERVICE_URL=http://localhost:7000
// - Sends task descriptions for classification
// - Receives priority and status predictions
```

### **Backend → MongoDB**

```javascript
// Database connection
MONGO_URI=mongodb://admin:admin123@127.0.0.1:27017/project?authSource=admin
// - Stores and retrieves task data
// - Manages user sessions
```

---

## 🔧 **How to Start Everything**

### **Option 1: Docker Compose (Recommended)**

```bash
# Start all services at once
docker-compose up --build

# Or in detached mode
docker-compose up -d --build
```

### **Option 2: Individual Services**

```bash
# Terminal 1: MongoDB
mongod

# Terminal 2: Backend
cd backend && npm run dev

# Terminal 3: AI Service
cd ai-service && python app.py

# Terminal 4: Frontend
cd frontend && npm run dev
```

### **Option 3: Using Startup Scripts**

```bash
# Use the provided startup script
start_project.bat
```

---

## 📊 **Service Health Checks**

### **Check if services are running:**

```bash
# Frontend
curl http://localhost:3000

# Backend API
curl http://localhost:5000/api/tasks

# AI Service
curl http://localhost:7000/debug/gemini-status

# MongoDB
mongosh --eval "db.adminCommand('ismaster')"
```

### **Expected Response Codes:**

- Frontend: 200 (HTML page)
- Backend: 200/201 (JSON API responses)
- AI Service: 200 (JSON with status)
- MongoDB: "ismaster" : true

---

## 🐳 **Docker Services Details**

### **Service Dependencies:**

```
Frontend → Backend → MongoDB
                ↓
            AI Service
```

### **Container Names:**

- `crudwithai-frontend-1`
- `crudwithai-backend-1`
- `crudwithai-ai-service-1`
- `crudwithai-mongo-1`

### **Volume Management:**

- `mongo-data` - Persistent MongoDB data
- Network: `app-network` - Internal service communication

---

## 🚨 **Troubleshooting Services**

### **If Frontend won't start:**

- Check if port 3000 is available
- Verify Node.js and npm are installed
- Clear Next.js cache: `rm -rf .next`

### **If Backend won't start:**

- Check MongoDB connection
- Verify environment variables in `.env`
- Check if port 5000 is available

### **If AI Service won't start:**

- Check Python dependencies: `pip install -r requirements.txt`
- Verify Flask installation
- Check if port 7000 is available

### **If MongoDB won't start:**

- Check if MongoDB service is running
- Verify authentication credentials
- Check if port 27017 is available

---

## 📱 **Access Points**

| Service         | URL                               | Purpose           |
| --------------- | --------------------------------- | ----------------- |
| **Main App**    | http://localhost:3000             | Full application  |
| **Backend API** | http://localhost:5000/api/tasks   | API endpoints     |
| **AI Service**  | http://localhost:7000/predict     | AI classification |
| **MongoDB**     | mongodb://localhost:27017/project | Database          |

---

## 🔄 **Development Workflow**

1. **Start all services** using Docker or individual terminals
2. **Access the app** at http://localhost:3000
3. **Create tasks** through the frontend interface
4. **AI automatically classifies** task priority and status
5. **View tasks** in the dashboard
6. **Edit/delete tasks** as needed

The entire application works together to provide a **CRUD interface with AI-powered task management**!
