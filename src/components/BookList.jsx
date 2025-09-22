import React from "react";
import BookItem from "./BookItem";

function BookList({ books, toggleIssue, deleteBook }) {
  return (
    <div className="book-list">
      {books.length === 0 ? (
        <p>No books found.</p>
      ) : (
        books.map((book) => (
          <BookItem
            key={book.id}
            book={book}
            toggleIssue={toggleIssue}
            deleteBook={deleteBook}
          />
        ))
      )}
    </div>
  );
}

export default BookList;