# Library Management System

## Experiment 3

## About the Project
This project is a simple **Library Management System** developed using **Next.js, React, TypeScript, and Tailwind CSS**.

The application allows users to add, delete, and search books.  
All book data is stored in **browser local storage**, so it remains saved even after refreshing the page.

This project was developed and tested locally using **Visual Studio Code**.

---

## Tech Stack
- Next.js
- React
- TypeScript
- Tailwind CSS
- Browser Local Storage

---

## Folder Structure

Library-Management-System/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
├── public/
├── package.json
├── tsconfig.json
└── README.md

---

## How the Project Works

- The user enters a book title and author name.
- Clicking **Add Book** adds the book to the list.
- The list of books is displayed on the screen.
- The user can delete any book.
- A search field filters books in real time.
- Books are saved in local storage so they remain after refresh.

---

## Implementation Details

### Layout (layout.tsx)
Defines the basic HTML structure and wraps all pages of the application.

```tsx
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
