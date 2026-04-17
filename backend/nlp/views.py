from rest_framework import views, response, status
from scraper.book_scraper import BookScraper
from books.models import Book
from books.serializers import BookSerializer
from .services.ai_service import AIService
from .services.rag_service import RAGService

class UploadBooksView(views.APIView):
    """
    API endpoint to scrape books from a website and save them to the database.
    Also handles AI-driven summarization, classification, and vector indexing.
    """
    def post(self, request):
        """
        Triggers the scraper and processes the results.
        :param limit: (Optional) Number of books to scrape. Default is 5.
        """
        limit = request.data.get('limit', 5)
        scraper = BookScraper(headless=True)
        books_data = scraper.scrape_books(limit=limit)
        
        ai_service = AIService()
        rag_service = RAGService()
        
        saved_books = []
        
        for item in books_data:
            # Check if book already exists in DB to avoid duplicates
            book, created = Book.objects.get_or_create(
                url=item['url'],
                defaults={
                    'title': item['title'],
                    'rating': item['rating'],
                    'description': item['description']
                }
            )
            
            # If it's a new book or missing a summary, enrich it with AI
            if created or not book.summary:
                # Part 1: Generate AI Summary and Genre using Gemini
                book.summary = ai_service.generate_summary(book.title, book.description)
                book.genre = ai_service.classify_genre(book.title, book.description)
                book.save()
                
                # Part 2: Add to ChromaDB vector store for RAG
                rag_service.add_book_to_vector_db(book.id, book.title, book.description)
            
            saved_books.append(book)
            
        serializer = BookSerializer(saved_books, many=True)
        return response.Response(serializer.data, status=status.HTTP_201_CREATED)

class AskQuestionView(views.APIView):
    """
    API endpoint to ask questions about the scraped books.
    Uses Retrieval-Augmented Generation (RAG) to provide grounded answers.
    """
    def post(self, request):
        """
        Processes a user question and returns an AI-generated answer.
        :param question: The natural language question from the user.
        """
        question = request.data.get('question')
        if not question:
            return response.Response({"error": "Question is required"}, status=status.HTTP_400_BAD_REQUEST)
        
        # Use RAG service to query ChromaDB and generate answer with Gemini
        rag_service = RAGService()
        answer, context = rag_service.ask_question(question)
        
        return response.Response({
            "answer": answer,
            "context": context
        })
