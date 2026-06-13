# How to Run

## Prerequisites
- Python 3.10+
- Node.js 18+
- Tesseract OCR installed on your system
- Git

## Backend setup
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

## Frontend setup
```bash
cd frontend
npm install
npm run dev
```

## Blockchain setup
```bash
cd blockchain
npm install
npx hardhat compile
npx hardhat run deploy.js --network mumbai
```

## Environment variables
Create a `.env` file in the blockchain folder with:
```env
POLYGON_RPC_URL=
PRIVATE_KEY=
```

Create a frontend `.env.local` file with:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Usage
1. Start the backend.
2. Start the frontend.
3. Upload a certificate image.
4. View OCR results, anomaly score, and certificate hash.

## Notes
- Use synthetic sample images from the `data/` folder.
- The anomaly detector is a prototype and should be improved with trained data later. 
