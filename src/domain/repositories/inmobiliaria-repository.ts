import { Inmobiliaria, CreateInmobiliariaRequest, UpdateInmobiliariaRequest } from '../entities/inmobiliaria';

export interface InmobiliariaRepository {
  getAll(): Promise<Inmobiliaria[]>;
  getById(id: string): Promise<Inmobiliaria | null>;
  create(inmobiliaria: CreateInmobiliariaRequest): Promise<Inmobiliaria>;
  update(inmobiliaria: UpdateInmobiliariaRequest): Promise<Inmobiliaria>;
  delete(id: string): Promise<void>;
  getByName(name: string): Promise<Inmobiliaria[]>;
  getActive(): Promise<Inmobiliaria[]>;
}