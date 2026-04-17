import google.generativeai as genai
from django.conf import settings

class AIService:
    """
    Service class to interact with Google Gemini AI.
    Handles book summarization and genre classification.
    """
    def __init__(self):
        """
        Initializes the Gemini AI model using the API key from settings.
        """
        self.api_key = getattr(settings, 'GEMINI_API_KEY', None)
        if self.api_key:
            genai.configure(api_key=self.api_key)
            self.model = genai.GenerativeModel('gemini-flash-latest')
        else:
            self.model = None

    def generate_summary(self, title, description):
        """
        Generates a 2-3 sentence summary of a book.
        :param title: Title of the book.
        :param description: Original description of the book.
        :return: AI-generated summary string.
        """
        if not self.model:
            return "Gemini API key not configured."
        
        prompt = f"Summarize the following book description in 2-3 sentences:\nTitle: {title}\nDescription: {description}"
        try:
            response = self.model.generate_content(prompt)
            return response.text.strip()
        except Exception as e:
            return f"Error generating summary: {str(e)}"

    def classify_genre(self, title, description):
        """
        Classifies the book into a specific genre using AI.
        :param title: Title of the book.
        :param description: Description of the book.
        :return: Single-word genre name.
        """
        if not self.model:
            return "Unknown"
        
        prompt = f"Classify the genre of this book into a single word (e.g., Fiction, Non-fiction, Fantasy, Mystery, etc.). Return only the genre name.\nTitle: {title}\nDescription: {description}"
        try:
            response = self.model.generate_content(prompt)
            # Remove trailing periods and whitespace
            return response.text.strip().replace(".", "")
        except Exception as e:
            return "Misc"
