import { useEffect, useState } from "react";
import type { Book } from "../types/book";
import { searchBooks } from "../services/books.service";
import { useDebounce } from "../hooks/useDebounce";
import SearchBar from "../components/SearchBar";
import BookCard from "../components/BookCard";
import Spinner from "../components/Spinner";

const HomePage = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalItems, setTotalItems] = useState(0);

  const [showSpinner, setShowSpinner] = useState(false);

  const debouncedSearch = useDebounce(search, 500);

  const totalPages = Math.ceil(totalItems / pageSize);

  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    document.title = "Books App";
  }, []);

  useEffect(() => {
    if (!initialized) return;

    sessionStorage.setItem(
      "bookSearch",
      JSON.stringify({
        search,
        currentPage,
        pageSize,
      })
    );
  }, [initialized, search, currentPage, pageSize]);

  useEffect(() => {
    let timer: number;

    if (loading) {
      timer = window.setTimeout(() => {
        setShowSpinner(true);
      }, 300);
    } else {
      setShowSpinner(false);
    }

    return () => clearTimeout(timer);
  }, [loading]);

  useEffect(() => {
    const savedSearch = sessionStorage.getItem("bookSearch");

    if (savedSearch) {
      const parsed = JSON.parse(savedSearch);

      setSearch(parsed.search ?? "");
      setCurrentPage(parsed.currentPage ?? 1);
      setPageSize(parsed.pageSize ?? 10);
    }

    setInitialized(true);
  }, []);

  useEffect(() => {
    if (!initialized) return;

    sessionStorage.setItem(
      "bookSearch",
      JSON.stringify({
        search,
        currentPage,
        pageSize,
      })
    );
  }, [initialized, search, currentPage, pageSize]);

  useEffect(() => {
    if (!debouncedSearch.trim()) {
      setBooks([]);
      setTotalItems(0);
      setError("");
      return;
    }

    const fetchBooks = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await searchBooks(
          debouncedSearch,
          currentPage,
          pageSize
        );

        setBooks(data.items ?? []);
        setTotalItems(prev => prev || data.totalItems);
      } catch (error) {
        setError(
          "An error occurred while loading books. Please try again."
        );
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [debouncedSearch, currentPage, pageSize]);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="mb-6 text-3xl font-bold">
        Books App
      </h1>

      <div className="mb-6 flex flex-col gap-4 md:flex-row">
        <div className="flex-1">
          <SearchBar
            value={search}
            onChange={(value) => {
              setSearch(value);
              setCurrentPage(1);
            }}
          />
        </div>

        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setCurrentPage(1);
          }}
          className="rounded-lg border bg-white px-4"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={15}>15</option>
          <option value={20}>20</option>
        </select>
      </div>

      {totalItems > 0 && (
        <div className="mb-4 text-sm text-slate-500">
          {totalItems.toLocaleString()} results found
        </div>
      )}

      {error && (
        <div className="mb-6 rounded-lg bg-red-100 p-4 text-red-700">
          {error}
        </div>
      )}

      {showSpinner && books.length === 0 && (
        <Spinner />
      )}

      {!loading &&
        books.length === 0 &&
        debouncedSearch.trim() &&
        !error && (
          <div className="text-center text-slate-500">
            No books found
          </div>
      )}

      {!loading && books.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
              />
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() =>
                setCurrentPage((page) =>
                  Math.max(page - 1, 1)
                )
              }
              disabled={currentPage === 1}
              className="rounded-lg border bg-white px-4 py-2 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(page + 1, totalPages)
                )
              }
              disabled={
                currentPage === totalPages ||
                totalPages === 0
              }
              className="rounded-lg border bg-white px-4 py-2 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default HomePage;