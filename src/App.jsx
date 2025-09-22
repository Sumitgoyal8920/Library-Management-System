import React, { useState, useEffect } from "react";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState("");

  // Load books from localStorage
  useEffect(() => {
    const storedBooks = JSON.parse(localStorage.getItem("books")) || [];
    setBooks(storedBooks);
  }, []);

  // Save books to localStorage
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  // Add book
  const addBook = (book) => {
    setBooks([...books, { ...book, id: Date.now(), issued: false }]);
  };

  // Toggle issue/return
  const toggleIssue = (id) => {
    setBooks(
      books.map((b) => (b.id === id ? { ...b, issued: !b.issued } : b))
    );
  };

  // Delete book
  const deleteBook = (id) => {
    setBooks(books.filter((b) => b.id !== id));
  };

  // Filtered Books
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "available" && !book.issued) ||
      (filter === "issued" && book.issued);

    return matchesSearch && matchesFilter;
  });

  // Login
  const handleLogin = (username, password) => {
    if (username === "Sumit" && password === "sumit@1234") {
      setIsLoggedIn(true);
      setUser(username);
    } else {
      alert("❌ Invalid Credentials! Try admin / 1234");
    }
  };

  // Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser("");
  };

  return (
    <div className="container">
      {!isLoggedIn ? (
        <LoginForm onLogin={handleLogin} />
      ) : (
        <>
          <h1>📚 Library Management</h1>
          <p>
            Welcome, {user} <button onClick={handleLogout}>Logout</button>
          </p>

          {/* Search & Filter */}
          <div className="filters">
            <input
              type="text"
              placeholder="🔍 Search by title or author"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All Books</option>
              <option value="available">Available</option>
              <option value="issued">Issued</option>
            </select>
          </div>

          {/* Book Management */}
          <BookForm addBook={addBook} />
          <BookList
            books={filteredBooks}
            toggleIssue={toggleIssue}
            deleteBook={deleteBook}
          />
        </>
      )}
    </div>
  );
}

export default App;

// 🔹 Login Component
function LoginForm({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(username, password);
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <h2>🔐 Login</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Login</button>
    </form>
  );
}