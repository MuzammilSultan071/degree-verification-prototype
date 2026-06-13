# AI-Powered Degree Verification Prototype

A prototype system for verifying degree certificates using OCR, anomaly scoring, and blockchain hashing.

## Features
- Certificate image upload.
- OCR extraction of fields like name, roll number, certificate ID, marks, and date.
- Simple anomaly scoring for tampering detection.
- SHA-256 certificate hashing for blockchain verification.
- Prototype frontend built with Next.js.
- FastAPI backend with verification endpoints.

## Tech Stack
- Frontend: Next.js, TypeScript
- Backend: FastAPI, Python, OpenCV, Tesseract
- Blockchain: Solidity, Hardhat, Polygon testnet
- Testing: Pytest

## Project Structure
See:
- `docs/ARCHITECTURE.md`
- `docs/HOW_TO_RUN.md`

## Status
Prototype / In progress

## How it works
1. User uploads a certificate image.
2. Backend extracts text using OCR.
3. Backend scores the image for tampering risk.
4. Backend generates a SHA-256 hash.
5. Hash can be stored or verified using a smart contract.

## Setup
Follow the instructions in `docs/HOW_TO_RUN.md`.

## Disclaimer
This project uses synthetic or demo data for prototype purposes.