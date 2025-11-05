import { useState, useEffect, useCallback } from 'react';
import { Inmobiliaria } from '../../domain/entities/inmobiliaria';
import { GetAllInmobiliariasUseCase } from '../../application/use-cases/get-all-inmobiliarias';
import { GetActiveInmobiliariasUseCase } from '../../application/use-cases/get-active-inmobiliarias';

export interface UseInmobiliariasState {
  inmobiliarias: Inmobiliaria[];
  loading: boolean;
  error: string | null;
}

export interface UseInmobiliariasReturn extends UseInmobiliariasState {
  refresh: () => void;
}

export function useInmobiliarias(
  getAllUseCase: GetAllInmobiliariasUseCase,
  getActiveUseCase: GetActiveInmobiliariasUseCase,
  onlyActive: boolean = true
): UseInmobiliariasReturn {
  const [state, setState] = useState<UseInmobiliariasState>({
    inmobiliarias: [],
    loading: true,
    error: null,
  });

  const fetchInmobiliarias = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      
      const inmobiliarias = onlyActive 
        ? await getActiveUseCase.execute()
        : await getAllUseCase.execute();
      
      setState(prev => ({
        ...prev,
        inmobiliarias,
        loading: false,
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Error desconocido',
        loading: false,
      }));
    }
  }, [getAllUseCase, getActiveUseCase, onlyActive]);

  useEffect(() => {
    fetchInmobiliarias();
  }, [fetchInmobiliarias]);

  return {
    ...state,
    refresh: fetchInmobiliarias,
  };
}