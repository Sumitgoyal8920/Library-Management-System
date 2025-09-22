import React from "react";

function BookItem({ book, toggleIssue, deleteBook }) {
  return (
    <div  className={`book-item ${book.issued ? "issued" : "available"}`}>
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>Status: {book.issued ? "Issued ❌" : "Available ✅"}</p>
      <button onClick={() => toggleIssue(book.id)}>
        {book.issued ? "Return" : "Issue"}
      </button>
      <button onClick={() => deleteBook(book.id)} className="delete">
        Delete
      </button>
    </div>
  );
}

export default BookItem;