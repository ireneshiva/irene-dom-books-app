import type { Book } from "../types/book";
import { Link } from "react-router-dom";

type BookCardProps = {
  book: Book;
};

const BookCard = ({ book }: BookCardProps) => {
  return (
    <Link
      to={`/books/${book.id}`}
      className="block h-full"
    >
      <div className="flex h-full flex-col rounded-xl bg-white p-4 shadow-md transition-all hover:shadow-xl">
        {book.volumeInfo.imageLinks?.thumbnail ? (
          <img
            src={book.volumeInfo.imageLinks.thumbnail}
            alt={book.volumeInfo.title}
            className="mx-auto mb-4 h-56 object-contain"
          />
        ) : (
          <div className="mb-4 flex h-56 items-center justify-center rounded bg-slate-100">
            No image
          </div>
        )}

        <h2 className="mb-2 line-clamp-2 text-lg font-semibold">
          {book.volumeInfo.title}
        </h2>

        <p className="mb-3 text-sm text-slate-500">
          {book.volumeInfo.authors?.join(", ")}
        </p>

        <p className="line-clamp-2 text-sm text-slate-600">
          {book.volumeInfo.description ||
            "No description available"}
        </p>
      </div>
    </Link>
  );
};

export default BookCard;