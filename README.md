
# 🛡️ TrustShield AI: Cybersecurity & Fraud Prevention System

**TrustShield AI** is a next-generation security platform designed to detect digital fraud, analyze suspicious messages, verify documents, and scan dangerous URLs using a hybrid of local forensics and Cloud AI (Gemini).

-----

## 🚀 Prerequisite Checklist

Before starting, ensure you have the following installed on your machine:

  * **Python 3.9+** (For the Backend)
  * **Node.js & npm** (For the Frontend)
  * **API Keys:**
      * Google Gemini API Key
      * Google Safe Browsing API Key (Optional but recommended)

-----

## 🛠️ Step 1: Launch the Backend (The Brain)

The backend runs the Python server, handles OCR, AI analysis, and forensic logic.

### 1\. Navigate to the backend directory

Open your **first terminal** and run:

```bash
cd backend
```

### 2\. Set up a Virtual Environment (Recommended)

This keeps your dependencies isolated.

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Mac/Linux
python3 -m venv venv
source venv/bin/activate
```

### 3\. Install AI Dependencies

Install the required machine learning libraries, OCR tools, and framework utilities.

```bash
pip install fastapi uvicorn google-generativeai torch transformers spacy easyocr sentence_transformers numpy scikit-learn python-multipart paddlepaddle paddleocr opencv-python-headless playwright python-whois requests chromadb langdetect pandas python-dotenv
```

*Note: If you have an NVIDIA GPU, you can install the specific PyTorch version for faster processing, but the command above works for standard CPU setups.*

### 4\. Install System Requirements

Download the necessary browser binaries for URL scanning and language models for NLP.

```bash
playwright install chromium
python -m spacy download en_core_web_sm
```

### 5\. Configure API Keys

Create a `.env` file inside the `backend` folder and add your keys:

```env
GEMINI_API_KEY=your_actual_gemini_key_here
GOOGLE_SAFE_BROWSING_KEY=your_google_key_here
```

### 6\. Ignite the Engine 🔥

Start the backend server.

```bash
uvicorn main:app --reload --loop asyncio
```

✅ **Success Check:** You should see `INFO: Uvicorn running on http://127.0.0.1:8000`.

-----

## 💻 Step 2: Launch the Frontend (The Dashboard)

The frontend provides the visual interface for users to upload files and view reports.

### 1\. Navigate to the frontend directory

Open a **second terminal** and run:

```bash
cd frontend
```

### 2\. Install Dependencies

Download React and the core UI libraries.

```bash
npm install
```

### 3\. Install UI & Network Tools

We use `lucide-react` for icons and `axios` for connecting to the Python backend.

```bash
npm install lucide-react axios
npm install -D tailwindcss postcss autoprefixer
```

*(Optional: Initialize Tailwind if not already done)*

```bash
npx tailwindcss init -p
```

### 4\. Start the Dashboard 🚀

```bash
npm run dev
```

✅ **Success Check:** You should see a link like `Local: http://localhost:5173/`. Open this link in your browser.

-----

## 🧪 How to Test the System

Once both terminals are running, open **http://localhost:5173/** in your browser.

### 1\. Test Message Scanning

  * **Action:** Go to the "Message Scan" tab.
  * **Input:** Type "You won a lottery of $5000, click here\!" or upload a screenshot of a spam SMS.
  * **Expected Result:** The AI should flag this as **Suspicious/Spam** and highlight the intent.

### 2\. Test Payment Forensics

  * **Action:** Go to the "Payment Guard" tab.
  * **Input:** Upload a screenshot of a Google Pay transaction.
  * **Test Case:** Try uploading a "prank payment" screenshot (if you have one) or a real one.
  * **Expected Result:** It will analyze the font, layout, and metadata to determine if it is **Real** or **Fake**.

### 3\. Test URL Scanner

  * **Action:** Go to the "Web Scanner" tab.
  * **Input:** Paste a URL (e.g., `google.com` or a known phishing link).
  * **Expected Result:** The system will capture a screenshot, check the domain age, and verify SSL safety.

### 4\. Test Document Verification

  * **Action:** Go to the "Document Analyzer" tab.
  * **Input:** Upload a PDF invoice or an ID card image.
  * **Expected Result:** It will check for "Photoshopped" areas (ELA Heatmap) and verify the text content for legitimacy.

-----

## ⚠️ Troubleshooting

  * **"Module not found" error:** Ensure you activated the virtual environment (`venv`) before installing pip packages.
  * **Backend crashing on Windows:** Ensure you ran the start command exactly as: `uvicorn main:app --reload --loop asyncio`. The `--loop asyncio` flag is critical for Windows compatibility.
  * **Frontend API Error:** Ensure the backend is running on port `8000`. If it's on a different port, update the API URL in your frontend code.
