'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ApiError } from '../../shared/types/api';

interface TanStackProviderProps {
  children: React.ReactNode;
}

// Crear el QueryClient fuera del componente para evitar problemas de hidratación
const createQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutos
      gcTime: 10 * 60 * 1000, // 10 minutos (antes cacheTime)
      retry: (failureCount, error: unknown) => {
        // No reintentar para errores 404 o 403
        const apiError = error as ApiError;
        if (apiError?.statusCode === 404 || apiError?.statusCode === 403) {
          return false;
        }
        return failureCount < 3;
      },
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
      onError: (error) => {
        console.error('Mutation error:', error);
      },
    },
  },
});

let clientSideQueryClient: QueryClient | undefined = undefined;

function getQueryClient() {
  if (typeof window === 'undefined') {
    // Server side: siempre crear un nuevo client
    return createQueryClient();
  } else {
    // Client side: crear solo una vez
    if (!clientSideQueryClient) {
      clientSideQueryClient = createQueryClient();
    }
    return clientSideQueryClient;
  }
}

export function TanStackProvider({ children }: TanStackProviderProps) {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {process.env.NODE_ENV === 'development' && <ReactQueryDevtools />}
    </QueryClientProvider>
  );
}