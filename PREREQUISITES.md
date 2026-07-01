# Project Prerequisites Documentation

## AI Powered Debt Relief and Financial Recovery Platform

---

**Document Type:** Project Prerequisites & System Requirements
**Project Title:** AI Powered Debt Relief and Financial Recovery Platform
**Submission Type:** Internship Project
**Technology Stack:** React.js · FastAPI · SQLite · Python · Google Gemini API · VS Code

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Hardware Requirements](#2-hardware-requirements)
3. [Software Requirements](#3-software-requirements)
4. [Python Package Dependencies](#4-python-package-dependencies)
5. [Frontend Dependencies](#5-frontend-dependencies)
6. [API & External Services](#6-api--external-services)
7. [Environment Configuration](#7-environment-configuration)
8. [Installation & Setup Guide](#8-installation--setup-guide)

---

## 1. Project Overview

This platform is an AI-powered web application designed to assist individuals in managing debt relief and financial recovery. It leverages machine learning insights and Google Gemini's generative AI to analyze a user's financial data, generate personalized debt settlement strategies, and provide actionable recovery suggestions.

| Property        | Details                                      |
|-----------------|----------------------------------------------|
| Project Type    | Full-Stack AI Web Application                |
| Frontend        | React.js                                     |
| Backend         | FastAPI (Python)                             |
| Database        | SQLite (via SQLAlchemy ORM)                  |
| AI Integration  | Google Gemini API (google-generativeai)      |
| IDE             | Visual Studio Code                           |
| Platform        | Windows                                      |

---

## 2. Hardware Requirements

### 2.1 Minimum Hardware Requirements

| Component       | Minimum Specification                        |
|-----------------|----------------------------------------------|
| Processor       | Intel Core i3 (8th Gen) or AMD Ryzen 3       |
| RAM             | 4 GB DDR4                                    |
| Storage         | 10 GB free disk space (HDD/SSD)              |
| Display         | 1280 × 720 resolution                        |
| Internet        | Broadband connection (for Gemini API calls)  |
| OS              | Windows 10 (64-bit)                          |

### 2.2 Recommended Hardware Requirements

| Component       | Recommended Specification                    |
|-----------------|----------------------------------------------|
| Processor       | Intel Core i5/i7 (10th Gen+) or AMD Ryzen 5  |
| RAM             | 8 GB DDR4 or higher                          |
| Storage         | 20 GB free SSD space                         |
| Display         | 1920 × 1080 Full HD resolution               |
| Internet        | Stable broadband (minimum 10 Mbps)           |
| OS              | Windows 10 / Windows 11 (64-bit)             |

> **Note:** Higher RAM (8 GB+) is recommended when running the React development server,
> FastAPI backend, and VS Code simultaneously.

---

## 3. Software Requirements

### 3.1 Core Software

| Software                  | Version        | Purpose                                         | Download Link                              |
|---------------------------|----------------|-------------------------------------------------|--------------------------------------------|
| Python                    | 3.10 or higher | Backend runtime for FastAPI and AI scripts      | https://www.python.org/downloads           |
| Node.js                   | 18.x or higher | React.js frontend runtime and npm package mgr   | https://nodejs.org                         |
| Visual Studio Code        | Latest         | Primary IDE for development                     | https://code.visualstudio.com              |
| Git                       | 2.x or higher  | Version control                                 | https://git-scm.com                        |
| SQLite                    | 3.x (bundled)  | Lightweight local database (bundled in Python)  | Built-in with Python                       |

### 3.2 VS Code Extensions (Required)

| Extension                        | Publisher        | Purpose                                      |
|----------------------------------|------------------|----------------------------------------------|
| Python                           | Microsoft        | Python language support and IntelliSense     |
| Pylance                          | Microsoft        | Python static type checking                  |
| ES7+ React/Redux Snippets        | dsznajder        | React.js code snippets                       |
| Prettier – Code Formatter        | Prettier         | Code formatting for JS/JSX/Python            |
| SQLite Viewer                    | Florian Klampfer | View and query SQLite `.db` files in VS Code |
| Thunder Client / REST Client     | Various          | Test FastAPI endpoints without Postman       |
| Markdown Preview Mermaid Support | Matt Bierner     | Render ERD and Mermaid diagrams in VS Code   |
| GitLens                          | GitKraken        | Enhanced Git version control in VS Code      |

### 3.3 Browser Requirements

| Browser          | Minimum Version | Notes                        |
|------------------|-----------------|------------------------------|
| Google Chrome    | 110+            | Recommended for development  |
| Microsoft Edge   | 110+            | Supported                    |
| Mozilla Firefox  | 110+            | Supported                    |

---

## 4. Python Package Dependencies

All packages are listed in `backend/requirements.txt`. Key dependencies are:

### 4.1 Backend Framework

| Package              | Version   | Purpose                                      |
|----------------------|-----------|----------------------------------------------|
| fastapi              | 0.115.0   | High-performance Python web API framework    |
| uvicorn              | 0.30.6    | ASGI server to run the FastAPI application   |
| starlette            | 0.38.6    | ASGI toolkit used internally by FastAPI      |
| python-multipart     | 0.0.9     | Handles file/form data uploads               |

### 4.2 Database

| Package              | Version   | Purpose                                      |
|----------------------|-----------|----------------------------------------------|
| SQLAlchemy           | 2.0.51    | ORM for managing SQLite database models      |
| greenlet             | 3.5.3     | Async support for SQLAlchemy                 |

### 4.3 AI & Google Gemini

| Package                        | Version   | Purpose                                      |
|--------------------------------|-----------|----------------------------------------------|
| google-generativeai            | 0.8.6     | Google Gemini API client for Python          |
| google-ai-generativelanguage   | 0.6.15    | Low-level Gemini language model interface    |
| google-api-core                | 2.25.2    | Core Google API utilities                    |
| google-auth                    | 2.55.1    | Google authentication for API access         |
| grpcio                         | 1.81.1    | gRPC protocol for Google API communication  |

### 4.4 Data & Machine Learning

| Package              | Version   | Purpose                                      |
|----------------------|-----------|----------------------------------------------|
| numpy                | 2.4.3     | Numerical computations for financial scoring |
| scikit-learn         | 1.8.0     | ML models for debt analysis                  |
| scipy                | 1.17.1    | Scientific computing support                 |
| PyPDF2               | 3.0.1     | PDF parsing for financial documents          |

### 4.5 Utilities

| Package              | Version   | Purpose                                      |
|----------------------|-----------|----------------------------------------------|
| pydantic             | 2.12.5    | Data validation and schema definitions       |
| python-dotenv        | 1.2.2     | Load environment variables from `.env` file  |
| requests             | 2.34.2    | HTTP requests to external APIs               |
| cryptography         | 49.0.0    | Secure password and data encryption          |

### 4.6 Install All Python Dependencies

```bash
pip install -r backend/requirements.txt
```

---

## 5. Frontend Dependencies

### 5.1 Initialize React Application

```bash
npx create-react-app frontend
cd frontend
```

### 5.2 Required npm Packages

| Package              | Purpose                                            |
|----------------------|----------------------------------------------------|
| axios                | HTTP client to connect React frontend to FastAPI   |
| react-router-dom     | Client-side routing between pages                  |
| tailwindcss          | Utility-first CSS framework for UI styling         |
| chart.js             | Data visualization for financial charts            |
| react-chartjs-2      | React wrapper for Chart.js                         |

### 5.3 Install Frontend Dependencies

```bash
npm install axios react-router-dom chart.js react-chartjs-2
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init
```

---

## 6. API & External Services

### 6.1 Google Gemini API

| Property        | Details                                                  |
|-----------------|----------------------------------------------------------|
| Service         | Google Gemini Generative AI                              |
| Model Used      | gemini-1.5-flash / gemini-pro                            |
| Purpose         | Generate AI-powered debt recovery suggestions            |
| Authentication  | API Key (stored in `.env` file)                          |
| Get API Key     | https://aistudio.google.com/app/apikey                   |
| Pricing         | Free tier available (suitable for student/intern use)    |

> **Important:** Never commit your API key to GitHub. Always store it in the `.env` file
> and add `.env` to your `.gitignore`.

---

## 7. Environment Configuration

Create a `.env` file inside the `backend/` folder with the following variables:

```env
GEMINI_API_KEY=your_google_gemini_api_key_here
DATABASE_URL=sqlite:///./debt.db
```

---

## 8. Installation & Setup Guide

### Step 1 — Clone the Repository

```bash
git clone https://github.com/your-username/AI-Dept-relief.git
cd AI-Dept-relief
```

### Step 2 — Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### Step 3 — Configure Environment Variables

```bash
# Create and edit the .env file in backend/
# Add your GEMINI_API_KEY
```

### Step 4 — Run the FastAPI Backend

```bash
uvicorn main:app --reload
```

Backend runs at: `http://127.0.0.1:8000`
API Docs available at: `http://127.0.0.1:8000/docs`

### Step 5 — Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

### Step 6 — Verify the Setup

| Service          | URL                          | Status Check                  |
|------------------|------------------------------|-------------------------------|
| FastAPI Backend  | http://127.0.0.1:8000        | Should return welcome message |
| API Docs (Swagger)| http://127.0.0.1:8000/docs  | Interactive API documentation |
| React Frontend   | http://localhost:3000        | Should load the UI            |

---

## Summary Checklist

| Requirement                        | Status   |
|------------------------------------|----------|
| Python 3.10+ installed             | ☐        |
| Node.js 18+ installed              | ☐        |
| VS Code installed                  | ☐        |
| VS Code Python extension installed | ☐        |
| VS Code React extension installed  | ☐        |
| Google Gemini API key obtained     | ☐        |
| .env file configured               | ☐        |
| pip dependencies installed         | ☐        |
| npm dependencies installed         | ☐        |
| Backend running on port 8000       | ☐        |
| Frontend running on port 3000      | ☐        |

---

*Document prepared for Internship Project Submission*
*Project: AI Powered Debt Relief and Financial Recovery Platform*
