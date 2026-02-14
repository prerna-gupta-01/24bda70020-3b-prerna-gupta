"use client";

import { useState, useEffect } from "react";

type Book = {
  id: number;
  title: string;
  author: string;
};

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [search, setSearch] = useState("");

  // ✅ Load books from localStorage when page loads
  useEffect(() => {
    const savedBooks = localStorage.getItem("books");
    if (savedBooks) {
      setBooks(JSON.parse(savedBooks));
    }
  }, []);

  // ✅ Save books to localStorage whenever books change
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  const addBook = () => {
    if (!title.trim() || !author.trim()) return;

    const newBook: Book = {
      id: Date.now(),
      title,
      author,
    };

    setBooks([...books, newBook]);
    setTitle("");
    setAuthor("");
  };

  const deleteBook = (id: number) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center pt-10 min-h-screen bg-gradient-to-br from-purple-200 to-purple-300">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">
        📚 Library Management System
      </h1>

      <div className="bg-white p-8 rounded-2xl shadow-lg w-[550px]">
        {/* Search */}
        <input
          type="text"
          placeholder="Search books..."
          className="w-full mb-6 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Add Book Section */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Book Title"
            className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Author"
            className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />

          <button
            onClick={addBook}
            className="bg-purple-600 hover:bg-purple-700 text-white px-5 rounded-lg transition"
          >
            Add
          </button>
        </div>

        {/* Book List */}
        <div className="max-h-60 overflow-y-auto">
          {filteredBooks.length === 0 ? (
            <p className="text-gray-500 text-center">
              No books found.
            </p>
          ) : (
            filteredBooks.map((book) => (
              <div
                key={book.id}
                className="flex justify-between items-center mb-3 p-3 border rounded-lg hover:bg-gray-50 transition"
              >
                <div>
                  <p className="font-semibold text-gray-800">
                    {book.title}
                  </p>
                  <p className="text-sm text-gray-500">
                    {book.author}
                  </p>
                </div>

                <button
                  onClick={() => deleteBook(book.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
