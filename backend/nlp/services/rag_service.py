import os
import chromadb
from chromadb.config import Settings
from sentence_transformers import SentenceTransformer
import google.generativeai as genai
from django.conf import settings

class RAGService:
    """
    Retrieval-Augmented Generation (RAG) Service.
    Uses ChromaDB for vector storage and SentenceTransformers for local embeddings.
    Integrates with Gemini for final answer generation based on retrieved context.
    """
    def __init__(self):
        """
        Initializes the Vector DB client and the embedding model.
        Also configures Gemini for generation.
        """
        # Embedding logic stays local and free (all-MiniLM-L6-v2 is a fast, robust model)
        self.model = SentenceTransformer('all-MiniLM-L6-v2')
        self.chroma_client = chromadb.PersistentClient(path=settings.CHROMA_DB_PATH)
        self.collection = self.chroma_client.get_or_create_collection(name="books")
        
        # Gemini configuration for final answer generation
        self.api_key = getattr(settings, 'GEMINI_API_KEY', None)
        if self.api_key:
            genai.configure(api_key=self.api_key)
            self.genai_model = genai.GenerativeModel('gemini-flash-latest')
        else:
            self.genai_model = None

    def add_book_to_vector_db(self, book_id, title, description):
        """
        Encodes book data into vectors and stores them in ChromaDB.
        :param book_id: Database ID of the book.
        :param title: Book title.
        :param description: Book description.
        """
        text = f"Title: {title}. Description: {description}"
        embedding = self.model.encode(text).tolist()
        
        self.collection.add(
            ids=[str(book_id)],
            embeddings=[embedding],
            metadatas=[{"title": title}],
            documents=[text]
        )

    def query_books(self, user_query, top_n=3):
        """
        Searches the vector database for the most relevant book snippets.
        :param user_query: The user's natural language question.
        :param top_n: Number of relevant documents to retrieve.
        :return: A concatenated string of relevant context.
        """
        query_embedding = self.model.encode(user_query).tolist()
        
        results = self.collection.query(
            query_embeddings=[query_embedding],
            n_results=top_n
        )
        
        context = "\n\n".join(results['documents'][0])
        return context

    def ask_question(self, question):
        """
        Full RAG pipeline: Retrieves context from ChromaDB and generates an answer using Gemini.
        :param question: The user's question.
        :return: (Answer string, Context used)
        """
        if not self.genai_model:
            return "Gemini API key not configured.", ""
        
        # Step 1: Retrieve context
        context = self.query_books(question)
        
        # Step 2: Generate answer using retrieved context
        prompt = f"""You are a helpful book assistant. Use the following book context to answer the user's question. 
If the answer is not in the context, say that you don't know based on the currently available books.

Context:
{context}

Question: {question}
Answer:"""

        try:
            response = self.genai_model.generate_content(prompt)
            return response.text.strip(), context
        except Exception as e:
            return f"Error: {str(e)}", context
