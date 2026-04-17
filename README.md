# BookInsight AI 📚

An intelligent, full-stack application that scrapes book data, generates AI-driven summaries and genre classifications using Gemini, and provides a Retrieval-Augmented Generation (RAG) interface for conversational book exploration.

## 🖼️ UI Screenshots

| Dashboard / Upload Interface | Book Gallery |
| :---: | :---: |
| ![Landing Page](./assets/screenshots/landing_upload.png) | ![Gallery](./assets/screenshots/book_gallery.png) |

| Book Details (AI Analysis) | RAG Q&A Interface |
| :---: | :---: |
| ![Detail Page](./assets/screenshots/book_detail.png) | ![QA Interface](./assets/screenshots/qa_interface.png) |

---

## 🚀 Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+
- Google Gemini API Key

### 1. Backend Setup
1. **Navigate to backend:** `cd backend`
2. **Environment Variables:** Create a `.env` file in the `backend/` directory with:
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key
   CHROMA_DB_PATH=./chroma_db
   ```
3. **Install dependencies:** `pip install -r requirements.txt`
4. **Prepare Database:**
   ```bash
   python manage.py migrate
   ```
5. **Start Server:**
   ```bash
   python manage.py runserver
   ```

### 2. Frontend Setup
1. **Navigate to frontend:** `cd frontend`
2. **Install dependencies:** `npm install`
3. **Start Dev Server:**
   ```bash
   npm run dev
   ```
   Access the app at `http://localhost:5173`.

---

## 📡 API Documentation

### **Books API**
- `GET /api/books/`: List all scraped books in the database.
- `GET /api/books/<id>/`: Retrieve detailed metadata for a specific book.
- `GET /api/recommendations/<int:pk>/`: Get AI-recommended similar books based on descriptions.

### **NLP & RAG API**
- `POST /api/upload/`: Scrapes a target site (`books.toscrape.com`) and enriches results with AI summaries and vector indexing.
  - **Body**: `{"limit": 5}`
- `POST /api/ask/`: Asks a natural language question about the scraped books using the RAG pipeline.
  - **Body**: `{"question": "Which books involve mystery or suspense?"}`
  - **Response**: Returns the AI answer and the specific context pulled from ChromaDB.

---

## ❓ Sample Questions & Answers

**Q: What is the book 'Sapiens' about?**
> **A:** Based on the provided context, *Sapiens: A Brief History of Humankind* by Dr. Yuval Noah Harari explores the history of the human species, from evolution in the Stone Age up to the twenty-first century. It integrates biological and historical perspectives to chart how humans have shaped the world.

**Q: Which books are classified as Fiction?**
> **A:** Following the context of your library, books like *Soumission* and *Sharp Objects* have been classified as Fiction and Mystery respectively based on their narrative descriptions.

---

## 🧪 Testing Samples
- **Scraper Test**: Run `python scraper/book_scraper.py` within the backend folder to verify connectivity to the source site.
- **AI Test**: You can test the vector database retrieval by requesting `/api/ask/` with a query that naturally fits one of the uploaded titles.

---

## 📦 Dependencies
- **Backend:** Django, Django REST Framework, ChromaDB, Sentence-Transformers, Selenium, Google-GenerativeAI.
- **Frontend:** React, Vite, Tailwind CSS, Framer Motion, Axios.
