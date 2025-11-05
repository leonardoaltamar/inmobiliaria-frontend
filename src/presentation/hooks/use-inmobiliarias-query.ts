import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Inmobiliaria, CreateInmobiliariaRequest, UpdateInmobiliariaRequest } from '../../domain/entities/inmobiliaria';
import { inmobiliariaRepository } from '../../shared/dependencies';
import { inmobiliariaKeys } from '../../infrastructure/query-keys/inmobiliaria-keys';

// Hook para obtener todas las inmobiliarias
export function useInmobiliarias() {
  return useQuery({
    queryKey: inmobiliariaKeys.lists(),
    queryFn: () => inmobiliariaRepository.getAll(),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
}

// Hook para obtener solo las inmobiliarias activas
export function useActiveInmobiliarias() {
  return useQuery({
    queryKey: inmobiliariaKeys.active(),
    queryFn: () => inmobiliariaRepository.getActive(),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
}

// Hook para obtener una inmobiliaria por ID
export function useInmobiliaria(id: string, enabled: boolean = true) {
  return useQuery({
    queryKey: inmobiliariaKeys.detail(id),
    queryFn: () => inmobiliariaRepository.getById(id),
    enabled: enabled && !!id,
    staleTime: 10 * 60 * 1000, // 10 minutos para detalles individuales
  });
}

// Hook para buscar inmobiliarias por nombre
export function useSearchInmobiliarias(searchQuery: string, enabled: boolean = true) {
  return useQuery({
    queryKey: inmobiliariaKeys.search(searchQuery),
    queryFn: () => inmobiliariaRepository.getByName(searchQuery),
    enabled: enabled && searchQuery.trim().length > 0,
    staleTime: 2 * 60 * 1000, // 2 minutos para búsquedas
  });
}

// Hook para crear una nueva inmobiliaria
export function useCreateInmobiliaria() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (inmobiliaria: CreateInmobiliariaRequest) => 
      inmobiliariaRepository.create(inmobiliaria),
    onSuccess: () => {
      // Invalidar todas las consultas relacionadas con inmobiliarias
      queryClient.invalidateQueries({ 
        queryKey: inmobiliariaKeys.all 
      });
    },
    onError: (error) => {
      console.error('Error creating inmobiliaria:', error);
    },
  });
}

// Hook para actualizar una inmobiliaria
export function useUpdateInmobiliaria() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (inmobiliaria: UpdateInmobiliariaRequest) => 
      inmobiliariaRepository.update(inmobiliaria),
    onSuccess: (updatedInmobiliaria) => {
      // Actualizar la caché del detalle específico
      queryClient.setQueryData(
        inmobiliariaKeys.detail(updatedInmobiliaria.id),
        updatedInmobiliaria
      );
      
      // Invalidar las listas para refrescar
      queryClient.invalidateQueries({ 
        queryKey: inmobiliariaKeys.lists() 
      });
      queryClient.invalidateQueries({ 
        queryKey: inmobiliariaKeys.active() 
      });
    },
    onError: (error) => {
      console.error('Error updating inmobiliaria:', error);
    },
  });
}

// Hook para eliminar una inmobiliaria
export function useDeleteInmobiliaria() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => inmobiliariaRepository.delete(id),
    onSuccess: (_, deletedId) => {
      // Remover de la caché del detalle
      queryClient.removeQueries({ 
        queryKey: inmobiliariaKeys.detail(deletedId) 
      });
      
      // Invalidar las listas
      queryClient.invalidateQueries({ 
        queryKey: inmobiliariaKeys.lists() 
      });
      queryClient.invalidateQueries({ 
        queryKey: inmobiliariaKeys.active() 
      });
    },
    onError: (error) => {
      console.error('Error deleting inmobiliaria:', error);
    },
  });
}

// Hook combinado para manejo de inmobiliarias con búsqueda
export function useInmobiliariasWithSearch(searchQuery: string = '') {
  // Como /api/properties devuelve por defecto las activas, usamos el mismo hook
  const mainQuery = useActiveInmobiliarias(); // Siempre usa /api/properties
  const searchQuery_ = useSearchInmobiliarias(searchQuery, searchQuery.length > 0);

  // Determinar qué datos mostrar
  let data: Inmobiliaria[] = [];
  let isLoading = false;
  let error: Error | null = null;

  if (searchQuery.trim().length > 0) {
    // Mostrar resultados de búsqueda
    data = searchQuery_.data || [];
    isLoading = searchQuery_.isLoading;
    error = searchQuery_.error;
  } else {
    // Mostrar lista normal (siempre activas desde /api/properties)
    data = mainQuery.data || [];
    isLoading = mainQuery.isLoading;
    error = mainQuery.error;
  }

  return {
    data,
    isLoading,
    error,
    refetch: () => {
      if (searchQuery.trim().length > 0) {
        return searchQuery_.refetch();
      } else {
        return mainQuery.refetch();
      }
    },
  };
}