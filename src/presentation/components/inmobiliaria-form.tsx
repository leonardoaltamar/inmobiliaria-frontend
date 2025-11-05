'use client';

import { useState } from 'react';
import { useCreateInmobiliaria, useUpdateInmobiliaria, useDeleteInmobiliaria } from '../hooks/use-inmobiliarias-query';
import { CreateInmobiliariaRequest, UpdateInmobiliariaRequest, Inmobiliaria } from '../../domain/entities/inmobiliaria';

interface InmobiliariaFormProps {
  inmobiliaria?: Inmobiliaria;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function InmobiliariaForm({ inmobiliaria, onSuccess, onCancel }: InmobiliariaFormProps) {
  const isEditing = !!inmobiliaria;
  
  const [formData, setFormData] = useState({
    nombre: inmobiliaria?.nombre || '',
    descripcion: inmobiliaria?.descripcion || '',
    telefono: inmobiliaria?.telefono || '',
    email: inmobiliaria?.email || '',
    direccion: inmobiliaria?.direccion || '',
    logo: inmobiliaria?.logo || '',
    sitioWeb: inmobiliaria?.sitioWeb || '',
  });

  const createMutation = useCreateInmobiliaria();
  const updateMutation = useUpdateInmobiliaria();
  const deleteMutation = useDeleteInmobiliaria();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (isEditing) {
        const updateData: UpdateInmobiliariaRequest = {
          id: inmobiliaria.id,
          ...formData,
        };
        await updateMutation.mutateAsync(updateData);
      } else {
        const createData: CreateInmobiliariaRequest = {
          ...formData,
          imagenes: formData.logo ? [formData.logo] : [],
        };
        await createMutation.mutateAsync(createData);
      }
      
      onSuccess?.();
    } catch (error) {
      console.error('Error saving inmobiliaria:', error);
    }
  };

  const handleDelete = async () => {
    if (!inmobiliaria || !confirm('¿Estás seguro de que quieres eliminar esta inmobiliaria?')) {
      return;
    }

    try {
      await deleteMutation.mutateAsync(inmobiliaria.id);
      onSuccess?.();
    } catch (error) {
      console.error('Error deleting inmobiliaria:', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isLoading = createMutation.isPending || updateMutation.isPending || deleteMutation.isPending;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        {isEditing ? 'Editar Inmobiliaria' : 'Nueva Inmobiliaria'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">
            Nombre *
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleInputChange}
            required
            disabled={isLoading}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50"
          />
        </div>

        <div>
          <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700">
            Descripción *
          </label>
          <textarea
            id="descripcion"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleInputChange}
            required
            rows={3}
            disabled={isLoading}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="telefono" className="block text-sm font-medium text-gray-700">
              Teléfono *
            </label>
            <input
              type="tel"
              id="telefono"
              name="telefono"
              value={formData.telefono}
              onChange={handleInputChange}
              required
              disabled={isLoading}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              disabled={isLoading}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50"
            />
          </div>
        </div>

        <div>
          <label htmlFor="direccion" className="block text-sm font-medium text-gray-700">
            Dirección *
          </label>
          <input
            type="text"
            id="direccion"
            name="direccion"
            value={formData.direccion}
            onChange={handleInputChange}
            required
            disabled={isLoading}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50"
          />
        </div>

        <div>
          <label htmlFor="logo" className="block text-sm font-medium text-gray-700">
            URL del Logo
          </label>
          <input
            type="url"
            id="logo"
            name="logo"
            value={formData.logo}
            onChange={handleInputChange}
            disabled={isLoading}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50"
          />
        </div>

        <div>
          <label htmlFor="sitioWeb" className="block text-sm font-medium text-gray-700">
            Sitio Web
          </label>
          <input
            type="url"
            id="sitioWeb"
            name="sitioWeb"
            value={formData.sitioWeb}
            onChange={handleInputChange}
            disabled={isLoading}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50"
          />
        </div>

        {/* Error Messages */}
        {(createMutation.error || updateMutation.error || deleteMutation.error) && (
          <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            Error: {(createMutation.error || updateMutation.error || deleteMutation.error)?.message}
          </div>
        )}

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Guardando...' : (isEditing ? 'Actualizar' : 'Crear')}
          </button>

          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 disabled:opacity-50"
            >
              Cancelar
            </button>
          )}

          {isEditing && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isLoading}
              className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50"
            >
              {deleteMutation.isPending ? 'Eliminando...' : 'Eliminar'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}