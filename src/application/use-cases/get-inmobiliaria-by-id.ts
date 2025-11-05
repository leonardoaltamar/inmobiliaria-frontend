import { InmobiliariaRepository } from '../../domain/repositories/inmobiliaria-repository';
import { Inmobiliaria } from '../../domain/entities/inmobiliaria';

export class GetInmobiliariaByIdUseCase {
  constructor(private inmobiliariaRepository: InmobiliariaRepository) {}

  async execute(id: string): Promise<Inmobiliaria | null> {
    if (!id) {
      throw new Error('ID es requerido');
    }
    
    return await this.inmobiliariaRepository.getById(id);
  }
}