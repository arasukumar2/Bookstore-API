const axios = require("axios");

// 🔟 Get all books – Using async/await
async function getAllBooks() {
  try {
    const res = await axios.get("http://localhost:3000/books");
    console.log("📚 All Books:", res.data);
  } catch (err) {
    console.error(err.message);
  }
}

// 11️⃣ Search by ISBN – Using Promises
function getBookByISBN(isbn) {
  axios.get(`http://localhost:3000/books/isbn/${isbn}`)
    .then(res => console.log("🔎 Book by ISBN:", res.data))
    .catch(err => console.error(err.message));
}

// 12️⃣ Search by Author – Async/Await
async function getBooksByAuthor(author) {
  try {
    const res = await axios.get(`http://localhost:3000/books/author/${author}`);
    console.log("🖋 Books by Author:", res.data);
  } catch (err) {
    console.error(err.message);
  }
}

// 13️⃣ Search by Title – Using Promises
function getBooksByTitle(title) {
  axios.get(`http://localhost:3000/books/title/${title}`)
    .then(res => console.log("📖 Books by Title:", res.data))
    .catch(err => console.error(err.message));
}

// Uncomment the one you want to test
getAllBooks();
// getBookByISBN("9780439139601");
// getBooksByAuthor("J.K. Rowling");
// getBooksByTitle("Harry Potter");
