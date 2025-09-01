import { Note, CreateNoteRequest, UpdateNoteRequest, Category, LoginRequest, AuthResponse } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const apiCall = async (endpoint: string, options: RequestInit = {}): Promise<any> => {
  const token = localStorage.getItem('token');
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  if (response.status === 401) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('auth');
    window.location.href = '/login';
    return;
  }

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return response.json();
  }
  
  return null;
};

export const authApi = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    return apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
  },
};

export const notesApi = {
  getAll: async (archived = false): Promise<Note[]> => {
    const endpoint = archived ? '/notes/archived' : '/notes/active';
    return apiCall(endpoint);
  },
    
  getById: async (id: string): Promise<Note> => {
    return apiCall(`/notes/${id}`);
  },
    
  create: async (note: CreateNoteRequest): Promise<Note> => {
    return apiCall('/notes', {
      method: 'POST',
      body: JSON.stringify(note)
    });
  },
    
  update: async (id: string, note: UpdateNoteRequest): Promise<Note> => {
    return apiCall(`/notes/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(note)
    });
  },
    
  delete: async (id: string): Promise<void> => {
    await apiCall(`/notes/${id}`, {
      method: 'DELETE'
    });
  },
    
    
  archive: async (id: string): Promise<Note> => {
    return apiCall(`/notes/${id}/archive`, {
      method: 'PATCH'
    });
  },
    
  unarchive: async (id: string): Promise<Note> => {
    return apiCall(`/notes/${id}/unarchive`, {
      method: 'PATCH'
    });
  },
};

export const categoriesApi = {
  getAll: async (): Promise<Category[]> => {
    return apiCall('/categories');
  },
    
  create: async (name: string, color: string): Promise<Category> => {
    return apiCall('/categories', {
      method: 'POST',
      body: JSON.stringify({ name, color })
    });
  },
    
  update: async (id: string, name: string, color: string): Promise<Category> => {
    return apiCall(`/categories/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ name, color })
    });
  },
    
  delete: async (id: string): Promise<void> => {
    await apiCall(`/categories/${id}`, {
      method: 'DELETE'
    });
  },
};