import { HttpClient } from '../infrastructure/services/http-client';
import { InmobiliariaApiRepository } from '../infrastructure/repositories/inmobiliaria-api-repository';
import { GetAllInmobiliariasUseCase } from '../application/use-cases/get-all-inmobiliarias';
import { GetActiveInmobiliariasUseCase } from '../application/use-cases/get-active-inmobiliarias';
import { GetInmobiliariaByIdUseCase } from '../application/use-cases/get-inmobiliaria-by-id';
import { SearchInmobiliariasByNameUseCase } from '../application/use-cases/search-inmobiliarias-by-name';
import { config } from '../shared/config';

// Crear instancia del cliente HTTP
const httpClient = new HttpClient(config.api.baseUrl);

// Crear instancia del repositorio
const inmobiliariaRepository = new InmobiliariaApiRepository(httpClient);

// Crear instancias de los casos de uso
export const getAllInmobiliariasUseCase = new GetAllInmobiliariasUseCase(inmobiliariaRepository);
export const getActiveInmobiliariasUseCase = new GetActiveInmobiliariasUseCase(inmobiliariaRepository);
export const getInmobiliariaByIdUseCase = new GetInmobiliariaByIdUseCase(inmobiliariaRepository);
export const searchInmobiliariasByNameUseCase = new SearchInmobiliariasByNameUseCase(inmobiliariaRepository);

// Exportar el repositorio por si se necesita directamente
export { inmobiliariaRepository };