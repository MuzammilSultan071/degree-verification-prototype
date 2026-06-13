 
# Architecture

## Overview
This project is an AI-powered degree verification prototype that combines OCR, anomaly scoring, and blockchain hashing.

## System Flow
1. User uploads a certificate image from the frontend.
2. Frontend sends the file to the FastAPI backend.
3. Backend preprocesses the image and extracts text using OCR.
4. Backend produces an anomaly score to estimate tampering risk.
5. Backend generates a SHA-256 hash of the extracted certificate fields.
6. Blockchain layer stores or verifies the certificate hash on-chain.

## Components
### Frontend
- Next.js upload interface.
- Displays OCR results, anomaly score, and hash.

### Backend
- FastAPI endpoints for OCR, anomaly scoring, and full verification.
- OCR preprocessing with OpenCV and Tesseract.
- Heuristic anomaly score for prototype validation.

### Blockchain
- Solidity smart contract stores certificate hash.
- Used for immutable verification of certificate records.

### Data
- Synthetic sample certificates.
- Tampered sample set for testing the prototype.

## Technologies
- Next.js
- FastAPI
- Python
- OpenCV
- Tesseract OCR
- Solidity
- Hardhat

## Design Choice
The blockchain stores only the certificate hash, not the full document, to reduce privacy risk and keep verification fast.