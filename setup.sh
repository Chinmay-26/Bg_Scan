#!/bin/bash
# Setup script for Wi-Fi Scan Dashboard

echo "🚀 Wi-Fi Scan Optimization Dashboard - Setup"
echo "=============================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Backend Setup
echo -e "${BLUE}Setting up Backend...${NC}"
cd backend

# Create virtual environment
echo "Creating Python virtual environment..."
python -m venv venv

# Activate virtual environment
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
    source venv/Scripts/activate
else
    source venv/bin/activate
fi

# Install dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt

# Create ML models
echo "Generating ML models..."
python create_models.py

echo -e "${GREEN}✓ Backend setup complete!${NC}"
echo ""

# Frontend Setup
echo -e "${BLUE}Setting up Frontend...${NC}"
cd ../frontend

echo "Installing Node dependencies..."
npm install

echo -e "${GREEN}✓ Frontend setup complete!${NC}"
echo ""

echo -e "${GREEN}✓ Setup complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Start Backend:"
echo "   cd backend"
echo "   python main.py"
echo ""
echo "2. In another terminal, Start Frontend:"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "Backend will run on: http://127.0.0.1:8000"
echo "Frontend will run on: http://localhost:5173"
