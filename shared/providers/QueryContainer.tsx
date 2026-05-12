'use client';

import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5, // 5 minutes
            gcTime: 1000 * 60 * 60, // 1 hour
            retry: 1
        },
        mutations: {
            retry: 1
        }
    }
});

interface QueryContainerProps {
    children: React.ReactNode;
}

export function QueryContainer({ children }: QueryContainerProps) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}