from django.urls import path
from .views import UploadBooksView, AskQuestionView

urlpatterns = [
    path('upload/', UploadBooksView.as_view(), name='upload-books'),
    path('ask/', AskQuestionView.as_view(), name='ask-question'),
]
