import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getBookById } from "../services/books.service";
import type { Book } from "../types/book";

const BookDetailPage = () => {
  const { id } = useParams();

  const [book, setBook] = useState<Book | null>(null);

  useEffect(() => {
    if (book) {
      document.title =
        book.volumeInfo.title;
    }
  }, [book]);

  useEffect(() => {
    const fetchBook = async () => {
      if (!id) return;

      try {
        const data = await getBookById(id);
        setBook(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchBook();
  }, [id]);

  if (!book) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-300 border-t-blue-600" />
      </div>
    );
  }


  const description = book.volumeInfo.description
  ? book.volumeInfo.description.replace(/<[^>]*>/g, "")
  : "No description available";

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-5xl rounded-xl bg-white p-8 shadow-md">
        <Link
          to="/"
          className="mb-8 inline-block text-blue-600 hover:underline"
        >
          ← Back to search
        </Link>

        <div className="grid gap-8 md:grid-cols-[250px_1fr]">
          <div>
            {book.volumeInfo.imageLinks?.thumbnail ? (
              <img
                src={book.volumeInfo.imageLinks.thumbnail}
                alt={book.volumeInfo.title}
                className="w-full rounded-xl shadow-lg"
              />
            ) : (
              <div className="flex h-[350px] items-center justify-center rounded-xl bg-slate-100">
                No image
              </div>
            )}
          </div>

          <div>
            <h1 className="mb-3 text-4xl font-bold">
              {book.volumeInfo.title}
            </h1>

            <p className="mb-6 text-lg text-slate-500">
              {book.volumeInfo.authors?.join(", ")}
            </p>

            <div className="mb-6 flex flex-wrap gap-6 text-sm text-slate-600">
              {book.volumeInfo.publishedDate && (
                <span>
                  <strong>Published:</strong>{" "}
                  {book.volumeInfo.publishedDate}
                </span>
              )}

              {book.volumeInfo.pageCount && (
                <span>
                  <strong>Pages:</strong>{" "}
                  {book.volumeInfo.pageCount}
                </span>
              )}

              <span>
                <strong>Rating:</strong>{" "}
                {book.volumeInfo.averageRating ?? "N/A"}
              </span>
            </div>

            <p className="mb-8 leading-8 text-slate-700">
              {description}
            </p>

            {book.volumeInfo.infoLink && (
              <a
                href={book.volumeInfo.infoLink}
                target="_blank"
                rel="noreferrer"
                className="inline-block rounded-lg bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700"
              >
                View on Google Books
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailPage;