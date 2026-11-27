import axios from "axios";
import type { SearchBooksResponse, Book } from "../types/book";

const BASE_URL = "https://www.googleapis.com/books/v1/volumes";

export const searchBooks = async (
  query: string,
  page: number,
  pageSize: number
): Promise<SearchBooksResponse> => {
  const startIndex = (page - 1) * pageSize;

  const response = await axios.get<SearchBooksResponse>(
    BASE_URL,
    {
      params: {
        q: query,
        startIndex,
        maxResults: pageSize,
        key: import.meta.env.VITE_GOOGLE_BOOKS_API_KEY,
      },
    }
  );

  return response.data;
};

export const getBookById = async (
  id: string
): Promise<Book> => {
  const response = await axios.get<Book>(
    `${BASE_URL}/${id}`,
    {
      params: {
        key: import.meta.env.VITE_GOOGLE_BOOKS_API_KEY,
      },
    }
  );

  return response.data;
};
