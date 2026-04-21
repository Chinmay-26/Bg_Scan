@echo off
REM Setup script for Wi-Fi Scan Dashboard (Windows)

echo.
echo 🚀 Wi-Fi Scan Optimization Dashboard - Setup
echo ============================================
echo.

REM Backend Setup
echo Setting up Backend...
cd backend

REM Create virtual environment
echo Creating Python virtual environment...
python -m venv venv

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install dependencies
echo Installing Python dependencies...
pip install -r requirements.txt

REM Create ML models
echo Generating ML models...
python create_models.py

echo.
echo ✓ Backend setup complete!
echo.

REM Frontend Setup
echo Setting up Frontend...
cd ..\frontend

echo Installing Node dependencies...
call npm install

echo.
echo ✓ Frontend setup complete!
echo.
echo ✓ Setup complete!
echo.
echo Next steps:
echo 1. Start Backend:
echo    cd backend
echo    python main.py
echo.
echo 2. In another terminal, Start Frontend:
echo    cd frontend
echo    npm run dev
echo.
echo Backend will run on: http://127.0.0.1:8000
echo Frontend will run on: http://localhost:5173
echo.
pause
