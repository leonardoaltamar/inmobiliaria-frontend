'use client';

import { useState } from 'react';
import { InmobiliariaGrid } from '../src/presentation/components/inmobiliaria-grid';
import { SearchBar } from '../src/presentation/components/search-bar';
import { Inmobiliaria } from '../src/domain/entities/inmobiliaria';
import { useInmobiliariasWithSearch } from '../src/presentation/hooks/use-inmobiliarias-query';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const { data: inmobiliarias, isLoading, error, refetch } = useInmobiliariasWithSearch(
    searchQuery
  );

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleInmobiliariaClick = (inmobiliaria: Inmobiliaria) => {
    // Aquí puedes manejar el clic en una inmobiliaria
    // Por ejemplo, navegar a una página de detalle
    console.log('Inmobiliaria seleccionada:', inmobiliaria);
    alert(`Seleccionaste: ${inmobiliaria.nombre}`);
  };

  // Convertir el error a string si existe
  const errorMessage = error ? (error as Error).message : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-gray-900">
                Inmobiliarias
              </h1>
              <button
                onClick={() => refetch()}
                disabled={isLoading}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
              >
                <svg className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Actualizar
              </button>
            </div>
            
            <div className="w-full max-w-lg">
              <SearchBar 
                onSearch={handleSearch}
                placeholder="Buscar inmobiliarias por nombre..."
                loading={isLoading && searchQuery.length > 0}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {searchQuery && (
          <div className="mb-6">
            <p className="text-sm text-gray-600">
              {isLoading ? 'Buscando...' : `Resultados para "${searchQuery}": ${inmobiliarias.length} inmobiliarias encontradas`}
            </p>
          </div>
        )}

        <InmobiliariaGrid
          inmobiliarias={inmobiliarias}
          loading={isLoading}
          error={errorMessage}
          onInmobiliariaClick={handleInmobiliariaClick}
        />

        {!isLoading && !error && inmobiliarias.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Mostrando {inmobiliarias.length} inmobiliarias
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
