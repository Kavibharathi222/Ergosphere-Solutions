import time
from selenium import webdriver
from selenium.webdriver.chrome.service import Service as ChromeService
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from webdriver_manager.chrome import ChromeDriverManager

class BookScraper:
    """
    Service class to scrape book data from 'books.toscrape.com'.
    Uses Selenium with a headless Chrome browser.
    """
    def __init__(self, headless=True):
        """
        Initializes the Chrome driver options.
        :param headless: If True, runs the browser in the background without a UI.
        """
        self.chrome_options = Options()
        if headless:
            self.chrome_options.add_argument("--headless")
        self.chrome_options.add_argument("--no-sandbox")
        self.chrome_options.add_argument("--disable-dev-shm-usage")
        
    def scrape_books(self, limit=10):
        """
        Scrapes a list of books including their titles, ratings, and descriptions.
        :param limit: Maximum number of books to scrape.
        :return: A list of dictionaries containing book information.
        """
        # Initialize Chrome driver using webdriver-manager for automatic setup
        driver = webdriver.Chrome(service=ChromeService(ChromeDriverManager().install()), options=self.chrome_options)
        books_data = []
        
        try:
            url = "http://books.toscrape.com/"
            driver.get(url)
            time.sleep(2) # Wait for page load
            
            # Find book containers on the main page
            book_elements = driver.find_elements(By.CSS_SELECTOR, ".product_pod")[:limit]
            
            for index, element in enumerate(book_elements):
                try:
                    title = element.find_element(By.CSS_SELECTOR, "h3 a").get_attribute("title")
                    book_url = element.find_element(By.CSS_SELECTOR, "h3 a").get_attribute("href")
                    rating_class = element.find_element(By.CSS_SELECTOR, ".star-rating").get_attribute("class")
                    rating = rating_class.replace("star-rating ", "")
                    
                    # Store basic data gathered from the list view
                    books_data.append({
                        "title": title,
                        "url": book_url,
                        "rating": rating,
                    })
                except Exception as e:
                    print(f"Error scraping book at index {index}: {e}")
            
            # Navigate to each book's detail page to get the description
            for book in books_data:
                driver.get(book["url"])
                time.sleep(1)
                try:
                    # Description is in a paragraph following the #product_description div
                    desc_para = driver.find_element(By.XPATH, "//div[@id='product_description']/following-sibling::p")
                    book["description"] = desc_para.text
                except:
                    book["description"] = "No description available."
                    
        finally:
            # Ensure the driver is closed even if an error occurs
            driver.quit()
            
        return books_data

if __name__ == "__main__":
    # Test script for manual verification
    scraper = BookScraper(headless=False)
    data = scraper.scrape_books(limit=2)
    print(data)
