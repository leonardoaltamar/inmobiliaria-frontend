export interface Inmobiliaria {
  id: string;
  nombre: string;
  descripcion: string;
  telefono: string;
  email: string;
  direccion: string;
  logo?: string;
  imagenes: string[];
  fechaCreacion: Date;
  activa: boolean;
  sitioWeb?: string;
  redes?: RedesSociales;
  traces?: PropertyTrace[];
}

export interface PropertyTrace {
  id: string;
  fechaVenta: Date;
  nombre: string;
  valor: number;
  impuesto: number;
}

export interface RedesSociales {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  linkedin?: string;
}

export interface CreateInmobiliariaRequest {
  nombre: string;
  descripcion: string;
  telefono: string;
  email: string;
  direccion: string;
  logo?: string;
  imagenes?: string[];
  sitioWeb?: string;
  redes?: RedesSociales;
}

export interface UpdateInmobiliariaRequest extends Partial<CreateInmobiliariaRequest> {
  id: string;
  activa?: boolean;
}