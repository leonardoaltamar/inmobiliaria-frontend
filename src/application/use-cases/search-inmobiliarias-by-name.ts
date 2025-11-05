import { InmobiliariaRepository } from '../../domain/repositories/inmobiliaria-repository';
import { Inmobiliaria } from '../../domain/entities/inmobiliaria';

export class SearchInmobiliariasByNameUseCase {
  constructor(private inmobiliariaRepository: InmobiliariaRepository) {}

  async execute(name: string): Promise<Inmobiliaria[]> {
    if (!name || name.trim().length === 0) {
      return [];
    }
    
    return await this.inmobiliariaRepository.getByName(name.trim());
  }
}