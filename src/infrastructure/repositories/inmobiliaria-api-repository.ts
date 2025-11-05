import { InmobiliariaRepository } from '../../domain/repositories/inmobiliaria-repository';
import { Inmobiliaria, CreateInmobiliariaRequest, UpdateInmobiliariaRequest } from '../../domain/entities/inmobiliaria';
import { HttpClient } from '../services/http-client';
import { PropertyResponse, PropertyImage, BackendApiError } from '../types/backend-types';

export class InmobiliariaApiRepository implements InmobiliariaRepository {
  private httpClient: HttpClient;

  constructor(httpClient: HttpClient) {
    this.httpClient = httpClient;
  }

  async getAll(): Promise<Inmobiliaria[]> {
    // El backend devuelve un array directo, no un ApiResponse
    const response = await this.httpClient.get<PropertyResponse[]>('/api/properties');
    return response.map(this.mapToInmobiliaria);
  }

  async getById(id: string): Promise<Inmobiliaria | null> {
    try {
      // El backend devuelve el objeto directo, no un ApiResponse
      const response = await this.httpClient.get<PropertyResponse>(`/api/properties/${id}`);
      return this.mapToInmobiliaria(response);
    } catch (error: unknown) {
      const apiError = error as BackendApiError;
      if (apiError?.statusCode === 404) {
        return null;
      }
      throw error;
    }
  }

  async create(inmobiliaria: CreateInmobiliariaRequest): Promise<Inmobiliaria> {
    const response = await this.httpClient.post<PropertyResponse>('/api/properties', inmobiliaria);
    return this.mapToInmobiliaria(response);
  }

  async update(inmobiliaria: UpdateInmobiliariaRequest): Promise<Inmobiliaria> {
    const response = await this.httpClient.put<PropertyResponse>(`/api/properties/${inmobiliaria.id}`, inmobiliaria);
    return this.mapToInmobiliaria(response);
  }

  async delete(id: string): Promise<void> {
    await this.httpClient.delete(`/api/properties/${id}`);
  }

  async getByName(name: string): Promise<Inmobiliaria[]> {
    // El backend expone el endpoint de búsqueda por query param `query`
    const response = await this.httpClient.get<PropertyResponse[]>(`/api/properties/search?query=${encodeURIComponent(name)}`);
    return response.map(this.mapToInmobiliaria);
  }

  async getActive(): Promise<Inmobiliaria[]> {
    // El backend devuelve un array directo, no un ApiResponse
    const response = await this.httpClient.get<PropertyResponse[]>('/api/properties');
    return response.map(this.mapToInmobiliaria);
  }

  private mapToInmobiliaria(data: PropertyResponse): Inmobiliaria {
    // Función helper para procesar URLs de imágenes
    const processImageUrl = (url: string): string => {
      if (!url) return '';
      // Si ya es una URL completa, devolverla tal como está
      if (url.startsWith('http://') || url.startsWith('https://')) {
        return url;
      }
      // Si es una ruta relativa, agregar el host del backend
      return `http://localhost:5249${url.startsWith('/') ? url : '/' + url}`;
    };

    // Procesar imágenes: usar mainImage como logo y propertyImages para el array de imágenes
    const mainImageUrl = data.mainImage?.file ? processImageUrl(data.mainImage.file) : '';
    const imageUrls = data.propertyImages
      ?.filter(img => img.enabled && img.file)
      .map(img => processImageUrl(img.file)) || [];

    // Procesar property traces
    const traces = data.propertyTraces?.map(trace => ({
      id: trace.idPropertyTrace?.toString() || '',
      fechaVenta: new Date(trace.dateSale),
      nombre: trace.name || '',
      valor: trace.value || 0,
      impuesto: trace.tax || 0,
    })) || [];

    return {
      id: data.idProperty?.toString() || '',
      nombre: data.name || '',
      descripcion: `Propiedad ${data.codeInternal} - Año ${data.year} - Precio: $${data.price?.toLocaleString()}`,
      telefono: 'Sin teléfono',
      email: 'sin-email@example.com',
      direccion: data.address || '',
      logo: mainImageUrl,
      imagenes: imageUrls,
      fechaCreacion: data.year ? new Date(data.year, 0, 1) : new Date(),
      activa: true,
      sitioWeb: '',
      redes: {},
      traces: traces,
    };
  }
}