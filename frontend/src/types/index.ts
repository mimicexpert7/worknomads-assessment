export type Role = "ADMIN" | "USER";

export type UserRow = {
    id: string;
    email: string;
    role: string;
};

export type AuditRow = {
    id: string;
    action: string;
    entity: string;
    actor: string;
    createdAt: string;
};

export interface User {
    id: string;
    email: string;
    role: Role;
}

export interface Book {
    id: string;
    title: string;
    author: string;
    isbn: string;
    description?: string;
    coverUrl?: string;
    publishedAt?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface Feedback {
    id: string;
    bookId: string;
    userId: string;
    rating: number;
    comment: string;
    status: "pending" | "approved" | "rejected";
    createdAt: string;
}

export interface Paginated<T> {
    data: T[];
    meta: { page: number; limit: number; total: number };
}
