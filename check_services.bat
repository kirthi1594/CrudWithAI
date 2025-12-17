@echo off
echo ========================================
echo    CrudWithAI - Service Status Checker
echo ========================================
echo.

set FRONTEND_RUNNING=0
set BACKEND_RUNNING=0
set AI_SERVICE_RUNNING=0
set MONGODB_RUNNING=0
set DOCKER_RUNNING=0

echo 🔍 Checking service status...
echo.

echo 1. Checking Docker Desktop...
tasklist /FI "IMAGENAME eq Docker Desktop.exe" 2>NUL | find /I /N "Docker Desktop.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo    ✅ Docker Desktop is running
    set DOCKER_RUNNING=1
) else (
    echo    ❌ Docker Desktop is NOT running
)

echo.
echo 2. Checking Frontend (Next.js on port 3000)...
curl -s -o nul -w "%%{http_code}" http://localhost:3000 > nul 2>&1
if "%ERRORLEVEL%"=="0" (
    echo    ✅ Frontend is accessible (http://localhost:3000)
    set FRONTEND_RUNNING=1
) else (
    echo    ❌ Frontend is NOT accessible
)

echo.
echo 3. Checking Backend API (Node.js on port 5000)...
curl -s -o nul -w "%%{http_code}" http://localhost:5000/api/tasks > nul 2>&1
if "%ERRORLEVEL%"=="0" (
    echo    ✅ Backend API is accessible (http://localhost:5000)
    set BACKEND_RUNNING=1
) else (
    echo    ❌ Backend API is NOT accessible
)

echo.
echo 4. Checking AI Service (Python/Flask on port 7000)...
curl -s -o nul -w "%%{http_code}" http://localhost:7000/debug/gemini-status > nul 2>&1
if "%ERRORLEVEL%"=="0" (
    echo    ✅ AI Service is accessible (http://localhost:7000)
    set AI_SERVICE_RUNNING=1
) else (
    echo    ❌ AI Service is NOT accessible
)

echo.
echo 5. Checking MongoDB (port 27017)...
curl -s -o nul -w "%%{http_code}" mongodb://localhost:27017 > nul 2>&1
if "%ERRORLEVEL%"=="0" (
    echo    ✅ MongoDB is accessible
    set MONGODB_RUNNING=1
) else (
    echo    ❌ MongoDB is NOT accessible
)

echo.
echo ========================================
echo                  SUMMARY
echo ========================================
echo.

if %DOCKER_RUNNING%==1 (
    echo 🐳 Docker Desktop: RUNNING
) else (
    echo 🐳 Docker Desktop: NOT RUNNING
)

if %FRONTEND_RUNNING%==1 (
    echo 🌐 Frontend (Next.js): RUNNING - http://localhost:3000
) else (
    echo 🌐 Frontend (Next.js): NOT RUNNING
)

if %BACKEND_RUNNING%==1 (
    echo 🔧 Backend API (Node.js): RUNNING - http://localhost:5000
) else (
    echo 🔧 Backend API (Node.js): NOT RUNNING
)

if %AI_SERVICE_RUNNING%==1 (
    echo 🤖 AI Service (Python): RUNNING - http://localhost:7000
) else (
    echo 🤖 AI Service (Python): NOT RUNNING
)

if %MONGODB_RUNNING%==1 (
    echo 🗄️  MongoDB: RUNNING - port 27017
) else (
    echo 🗄️  MongoDB: NOT RUNNING
)

echo.
echo ========================================
echo                  ACTIONS
echo ========================================

if %DOCKER_RUNNING%==0 (
    echo ⚠️  Start Docker Desktop first!
    echo    - Open Docker Desktop from Start Menu
    echo    - Wait for it to show green icon
)

if %FRONTEND_RUNNING%==0 (
    echo ⚠️  Frontend not running. Start with:
    echo    - Use start_project.bat
    echo    - Or: cd frontend ^&^& npm run dev
)

if %BACKEND_RUNNING%==0 (
    echo ⚠️  Backend not running. Start with:
    echo    - Use start_project.bat
    echo    - Or: cd backend ^&^& npm run dev
)

if %AI_SERVICE_RUNNING%==0 (
    echo ⚠️  AI Service not running. Start with:
    echo    - Use start_project.bat
    echo    - Or: cd ai-service ^&^& python app.py
)

if %MONGODB_RUNNING%==0 (
    echo ⚠️  MongoDB not running. Start with:
    echo    - Use start_project.bat
    echo    - Or: mongod
)

if %DOCKER_RUNNING%==1 (
    echo.
    echo 🚀 All services should be running via Docker.
    echo    Use: docker-compose ps
    echo    View logs: docker-compose logs -f
)

echo.
echo 🎯 Quick Actions:
echo    - Start everything: start_project.bat
echo    - Check Docker containers: docker-compose ps
echo    - View all logs: docker-compose logs -f
echo    - Restart services: docker-compose restart

echo.
pause