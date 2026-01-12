const API_URL = "http://localhost:8080/api/books";

let allBooks = []; // store all books globally

async function loadBooks() {
  try {
    const response = await fetch(API_URL);
    allBooks = await response.json();
    renderBooks(allBooks);
  } catch (error) {
    console.error("Error loading books:", error);
    document.getElementById("bookList").innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
        <h3>Failed to load books</h3>
        <p>Please check your backend connection.</p>
      </div>
    `;
  }
}

// 🔁 Render books
function renderBooks(books) {
  const bookList = document.getElementById("bookList");
  bookList.innerHTML = "";

  if (books.length === 0) {
    bookList.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 2rem;">
        <p>No books found</p>
      </div>
    `;
    return;
  }

  books.forEach(book => {
    const card = document.createElement("div");
    card.className = "book-card";

    card.innerHTML = `
      <img src="${book.imageUrl}" alt="${book.title}" onerror="this.src='https://via.placeholder.com/250x320?text=No+Image'">
      <div class="book-info">
        <h3>${book.title}</h3>
        <p class="author">by ${book.author}</p>
        <p class="price">₹${book.price}</p>

        <button class="btn btn-primary" onclick="viewBook(${book.id})">
          View Details
        </button>
      </div>
    `;

    bookList.appendChild(card);
  });
}

// 🔍 Search by title OR author
function searchBooks() {
  const query = document.getElementById("searchInput").value.toLowerCase();

  const filteredBooks = allBooks.filter(book =>
    book.title.toLowerCase().includes(query) ||
    book.author.toLowerCase().includes(query)
  );

  renderBooks(filteredBooks);
}

function viewBook(id) {
  window.location.href = `book.html?id=${id}`;
}

// 🔔 Attach search listener after page loads
document.addEventListener("DOMContentLoaded", () => {
  loadBooks();
  document
    .getElementById("searchInput")
    .addEventListener("input", searchBooks);
});
