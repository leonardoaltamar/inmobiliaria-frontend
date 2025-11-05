import { InmobiliariaRepository } from '../../domain/repositories/inmobiliaria-repository';
import { Inmobiliaria } from '../../domain/entities/inmobiliaria';

export class GetAllInmobiliariasUseCase {
  constructor(private inmobiliariaRepository: InmobiliariaRepository) {}

  async execute(): Promise<Inmobiliaria[]> {
    return await this.inmobiliariaRepository.getAll();
  }
}