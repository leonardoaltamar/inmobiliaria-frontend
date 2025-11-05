// Tipos para la respuesta del backend .NET
export interface PropertyResponse {
  idProperty: number;
  name: string;
  address: string;
  price: number;
  codeInternal: string;
  year: number;
  idOwner: number;
  owner: unknown;
  mainImage: PropertyImage | null;
  propertyImages: PropertyImage[];
  propertyTraces: PropertyTrace[];
}

export interface PropertyImage {
  idPropertyImage: number;
  idProperty: number;
  file: string;
  enabled: boolean;
}

export interface PropertyTrace {
  idPropertyTrace: number;
  idProperty: number;
  dateSale: string;
  name: string;
  value: number;
  tax: number;
}

export interface BackendApiError {
  message: string;
  statusCode: number;
  errors?: string[];
}