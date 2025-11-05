export const inmobiliariaKeys = {
  all: ['inmobiliarias'] as const,
  lists: () => [...inmobiliariaKeys.all, 'list'] as const,
  list: (filters: string = '') => [...inmobiliariaKeys.lists(), { filters }] as const,
  details: () => [...inmobiliariaKeys.all, 'detail'] as const,
  detail: (id: string) => [...inmobiliariaKeys.details(), id] as const,
  active: () => [...inmobiliariaKeys.all, 'active'] as const,
  search: (query: string) => [...inmobiliariaKeys.all, 'search', { query }] as const,
} as const;