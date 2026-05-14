import type { IncidentStatusFilter, IncidentTypeFilter } from '../types/incident'
import styles from './IncidentFilters.module.css'

interface IncidentFiltersProps {
  typeFilter: IncidentTypeFilter
  statusFilter: IncidentStatusFilter
  onTypeChange: (value: IncidentTypeFilter) => void
  onStatusChange: (value: IncidentStatusFilter) => void
}

const typeOptions: { value: IncidentTypeFilter; label: string }[] = [
  { value: 'all', label: 'Все типы' },
  { value: 'Transport', label: 'Transport' },
  { value: 'Utilities', label: 'Utilities' },
  { value: 'Security', label: 'Security' },
]

const statusOptions: { value: IncidentStatusFilter; label: string }[] = [
  { value: 'all', label: 'Все статусы' },
  { value: 'New', label: 'New' },
  { value: 'In Progress', label: 'In Progress' },
  { value: 'Resolved', label: 'Resolved' },
]

/** Два выпадающих списка: фильтрация уже делается в родителе (см. App). */
export function IncidentFilters({
  typeFilter,
  statusFilter,
  onTypeChange,
  onStatusChange,
}: IncidentFiltersProps) {
  return (
    <div className={styles.row} role="search" aria-label="Фильтры инцидентов">
      <div className={styles.field}>
        <label htmlFor="filter-type">Тип</label>
        <select
          id="filter-type"
          className={styles.select}
          value={typeFilter}
          onChange={(e) => onTypeChange(e.target.value as IncidentTypeFilter)}
        >
          {typeOptions.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="filter-status">Статус</label>
        <select
          id="filter-status"
          className={styles.select}
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value as IncidentStatusFilter)}
        >
          {statusOptions.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
