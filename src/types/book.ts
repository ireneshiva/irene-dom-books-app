export interface Book {
  id: string;
  volumeInfo: VolumeInfo;
}

export interface VolumeInfo {
  title: string;
  authors?: string[];
  description?: string;
  publishedDate?: string;
  pageCount?: number;
  categories?: string[];
  averageRating?: number;
  ratingsCount?: number;
  imageLinks?: ImageLinks;
  infoLink?: string;
}

export interface ImageLinks {
  thumbnail?: string;
  smallThumbnail?: string;
}

export interface SearchBooksResponse {
  totalItems: number;
  items: Book[];
}