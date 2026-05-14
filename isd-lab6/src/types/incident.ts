/**
 * Модель инцидента CityPulse и связанные типы для формы и фильтров.
 * Все строковые литералы совпадают с тем, что мы сохраняем в localStorage.
 */

export type IncidentType = 'Transport' | 'Utilities' | 'Security'

export type IncidentPriority = 'Low' | 'Medium' | 'High' | 'Critical'

export type IncidentStatus = 'New' | 'In Progress' | 'Resolved'

/** Значение фильтра по типу в интерфейсе: «все» или конкретный тип. */
export type IncidentTypeFilter = 'all' | IncidentType

/** Значение фильтра по статусу: «все» или конкретный статус. */
export type IncidentStatusFilter = 'all' | IncidentStatus

export interface Incident {
  id: string
  title: string
  type: IncidentType
  priority: IncidentPriority
  status: IncidentStatus
  district: string
  createdAt: string
  description: string
}
