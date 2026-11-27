# Books App

A responsive React application that allows users to search for books using the Google Books API.

## Live Demo

🔗 https://your-app.vercel.app

---

## Features

- Live search powered by Google Books API
- Debounced requests to reduce unnecessary API calls
- Pagination support
- Configurable page size (5, 10, 15, or 20 results per page)
- Book details page
- Direct access to the book's Google Books page through `infoLink`
- Responsive design
- Truncated descriptions with ellipsis
- Loading and error states
- Search state persistence using sessionStorage

---

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Google Books API

---

## Getting Started

### Clone the repository

```bash
git clone <repository-url>
cd books-app
```

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_GOOGLE_BOOKS_API_KEY=your_api_key
```

---

## Design Decisions

### Live Search

The application performs searches automatically while the user types, providing immediate feedback without requiring a submit button.

### Debounced API Calls

Search requests are debounced to avoid excessive API calls and improve performance.

### Search State Persistence

The latest search query, selected page, and page size are stored in `sessionStorage`.

This allows users to navigate to a book details page and return to their previous search without losing context.

### Empty Search Handling

Empty searches do not trigger API requests. Instead, the application displays an empty state until the user enters a search term.

### Pagination

Pagination is implemented using the Google Books API `startIndex` parameter and allows users to customize the number of results displayed per page.

---

## Assumptions

- Google Books API is the source of truth for all book information.
- Empty searches should not trigger API requests.
- Search state is preserved only during the current browser session.
- Users are expected to return to their previous search results after viewing a book's details.

---

## Future Improvements

- Unit tests
- Integration tests
- Accessibility improvements
- URL-based search persistence
- Advanced filtering by author, category, or language
- Error Boundary implementation

---

## Author

Technical assessment project built with React and TypeScript.