export interface User {
  id: string;
  username: string;
  email?: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
  categories: Category[];
}

export interface CreateNoteRequest {
  title: string;
  content: string;
  categoryIds?: string[];
}

export interface UpdateNoteRequest {
  title?: string;
  content?: string;
  isArchived?: boolean;
  categoryIds?: string[];
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ApiError {
  message: string;
  statusCode: number;
}