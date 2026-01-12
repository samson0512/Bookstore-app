const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");

async function loadBook() {
  const container = document.getElementById("bookDetails");

  if (!bookId) {
    container.innerHTML = "<p>Book not found</p>";
    return;
  }

  try {
    const book = await apiRequest(`/books/${bookId}`);

    if (!book || !book.id) {
      container.innerHTML = "<p>Book not found</p>";
      return;
    }

    const imagePath = book.imageUrl
      ? book.imageUrl
      : "images/default-book.png";

    container.innerHTML = `
      <img src="${imagePath}" alt="${book.title}">
      <h2>${book.title}</h2>
      <p><strong>Author:</strong> ${book.author}</p>
      <p>${book.description ?? ""}</p>
      <p><strong>Price:</strong> ₹${book.price}</p>
      <button onclick="addToCart(${book.id})">Add to Cart</button>
    `;
  } catch (err) {
    console.error("Error loading book:", err);
    container.innerHTML = "<p>Error loading book details</p>";
  }
}

async function addToCart(bookId) {
  try {
    await apiRequest(`/cart?bookId=${bookId}`, "POST");
    alert("Book added to cart!");
  } catch (err) {
    console.error("Error adding to cart:", err);
    alert("Failed to add book to cart");
  }
}


loadBook();
