import { InmobiliariaRepository } from '../../domain/repositories/inmobiliaria-repository';
import { Inmobiliaria } from '../../domain/entities/inmobiliaria';

export class GetActiveInmobiliariasUseCase {
  constructor(private inmobiliariaRepository: InmobiliariaRepository) {}

  async execute(): Promise<Inmobiliaria[]> {
    return await this.inmobiliariaRepository.getActive();
  }
}