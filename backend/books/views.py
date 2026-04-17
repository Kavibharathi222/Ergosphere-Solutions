from rest_framework import viewsets, views, response, status
from .models import Book
from .serializers import BookSerializer
from nlp.services.rag_service import RAGService

class BookViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Book.objects.all().order_by('-created_at')
    serializer_class = BookSerializer

class RecommendationView(views.APIView):
    def get(self, request, pk):
        try:
            book = Book.objects.get(pk=pk)
            rag_service = RAGService()
            
          
            query = f"Title: {book.title}. Description: {book.description}"
          
            
            query_embedding = rag_service.model.encode(query).tolist()
            results = rag_service.collection.query(
                query_embeddings=[query_embedding],
                n_results=4 # includes the book itself usually
            )
            
            similar_ids = [int(id) for id in results['ids'][0] if int(id) != pk]
            similar_books = Book.objects.filter(id__in=similar_ids)
            serializer = BookSerializer(similar_books, many=True)
            
            return response.Response(serializer.data)
        except Book.DoesNotExist:
            return response.Response({"error": "Book not found"}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return response.Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
