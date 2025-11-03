const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.json());

// Load data
const booksData = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "books.json")));
const usersData = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "users.json")));

let books = booksData.books;
let users = usersData.users;

// 1️⃣ Get the book list available in the shop
app.get("/books", (req, res) => {
  res.json(books);
});

// 2️⃣ Get books by ISBN
app.get("/books/isbn/:isbn", (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  book ? res.json(book) : res.status(404).json({ message: "Book not found" });
});

// 3️⃣ Get books by Author
app.get("/books/author/:author", (req, res) => {
  const filtered = books.filter(b => b.author.toLowerCase() === req.params.author.toLowerCase());
  filtered.length ? res.json(filtered) : res.status(404).json({ message: "No books by this author" });
});

// 4️⃣ Get books by Title
app.get("/books/title/:title", (req, res) => {
  const filtered = books.filter(b => b.title.toLowerCase().includes(req.params.title.toLowerCase()));
  filtered.length ? res.json(filtered) : res.status(404).json({ message: "No books found" });
});

// 5️⃣ Get book Review
app.get("/books/review/:isbn", (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  book ? res.json(book.reviews || {}) : res.status(404).json({ message: "Book not found" });
});

// 6️⃣ Register new user
app.post("/register", (req, res) => {
  const { username, password } = req.body;
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: "User already exists" });
  }
  users.push({ username, password });
  fs.writeFileSync(path.join(__dirname, "data", "users.json"), JSON.stringify({ users }, null, 2));
  res.json({ message: "User registered successfully" });
});

// 7️⃣ Login as a registered user
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  user ? res.json({ message: "Login successful" }) : res.status(401).json({ message: "Invalid credentials" });
});

// 8️⃣ Add/Modify Book Review
app.put("/auth/review/:isbn", (req, res) => {
  const { username, review } = req.body;
  const book = books.find(b => b.isbn === req.params.isbn);
  if (book) {
    book.reviews = book.reviews || {};
    book.reviews[username] = review;
    fs.writeFileSync(path.join(__dirname, "data", "books.json"), JSON.stringify({ books }, null, 2));
    res.json({ message: "Review added/updated" });
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// 9️⃣ Delete User’s Book Review
app.delete("/auth/review/:isbn", (req, res) => {
  const { username } = req.body;
  const book = books.find(b => b.isbn === req.params.isbn);
  if (book && book.reviews && book.reviews[username]) {
    delete book.reviews[username];
    fs.writeFileSync(path.join(__dirname, "data", "books.json"), JSON.stringify({ books }, null, 2));
    res.json({ message: "Review deleted" });
  } else {
    res.status(404).json({ message: "Review not found" });
  }
});

app.get("/", (req, res) => {
  res.send("<h1>📚 Welcome to the Bookstore API</h1><p>Try <a href='/books'>/books</a> to see all books.</p>");
});


const PORT = 3000;
app.listen(PORT, () => console.log(`📚 Server running on http://localhost:${PORT}`));
