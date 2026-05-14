import type {
  Incident,
  IncidentStatusFilter,
  IncidentTypeFilter,
} from '../types/incident'

/**
 * Чистая функция: не меняет исходный массив, только возвращает отфильтрованную копию.
 */
export function filterIncidents(
  incidents: Incident[],
  typeFilter: IncidentTypeFilter,
  statusFilter: IncidentStatusFilter,
): Incident[] {
  return incidents.filter((item) => {
    if (typeFilter !== 'all' && item.type !== typeFilter) return false
    if (statusFilter !== 'all' && item.status !== statusFilter) return false
    return true
  })
}
