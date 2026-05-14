import type { Incident } from '../types/incident'
import styles from './IncidentList.module.css'

interface IncidentListProps {
  incidents: Incident[]
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('ru-RU', {
      dateStyle: 'short',
      timeStyle: 'short',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

function priorityClass(priority: Incident['priority']): string {
  switch (priority) {
    case 'Critical':
      return styles.priorityCritical
    case 'High':
      return styles.priorityHigh
    case 'Medium':
      return styles.priorityMedium
    default:
      return styles.priorityLow
  }
}

function statusClass(status: Incident['status']): string {
  switch (status) {
    case 'Resolved':
      return styles.statusResolved
    case 'In Progress':
      return styles.statusProgress
    default:
      return styles.statusNew
  }
}

/** Таблица инцидентов: сюда уже передаётся отфильтрованный список. */
export function IncidentList({ incidents }: IncidentListProps) {
  if (incidents.length === 0) {
    return (
      <p className={styles.empty} role="status">
        Нет инцидентов, подходящих под выбранные фильтры.
      </p>
    )
  }

  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Название</th>
            <th>Тип</th>
            <th>Приоритет</th>
            <th>Статус</th>
            <th>Район</th>
            <th>Создан</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((inc) => (
            <tr key={inc.id}>
              <td>
                <div className={styles.titleCell}>
                  <span className={styles.title}>{inc.title}</span>
                  <span className={styles.desc} title={inc.description}>
                    {inc.description}
                  </span>
                </div>
              </td>
              <td>
                <span className={styles.badge}>{inc.type}</span>
              </td>
              <td>
                <span className={`${styles.pill} ${priorityClass(inc.priority)}`}>
                  {inc.priority}
                </span>
              </td>
              <td>
                <span className={`${styles.pill} ${statusClass(inc.status)}`}>
                  {inc.status}
                </span>
              </td>
              <td>{inc.district}</td>
              <td className={styles.date}>{formatDate(inc.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
