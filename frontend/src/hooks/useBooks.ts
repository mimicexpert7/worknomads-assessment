"use client";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api-client";
import { Paginated, Book } from "@/types";

export const useBooks = (page = 1, limit = 10, search = "") =>
    useQuery<Paginated<Book>>({
        queryKey: ["books", { page, limit, search }],
        queryFn: async () =>
            (await api.get("/books", { params: { page, limit, search } })).data,
    });
