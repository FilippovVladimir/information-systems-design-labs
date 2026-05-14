import type { Incident } from '../types/incident'
import styles from './StatsCards.module.css'

interface StatsCardsProps {
  incidents: Incident[]
}

function countActive(incidents: Incident[]): number {
  return incidents.filter((i) => i.status !== 'Resolved').length
}

function countResolved(incidents: Incident[]): number {
  return incidents.filter((i) => i.status === 'Resolved').length
}

function countCritical(incidents: Incident[]): number {
  return incidents.filter((i) => i.priority === 'Critical').length
}

/**
 * Четыре карточки по полному списку инцидентов (фильтры таблицы сюда не входят).
 */
export function StatsCards({ incidents }: StatsCardsProps) {
  const total = incidents.length
  const active = countActive(incidents)
  const resolved = countResolved(incidents)
  const critical = countCritical(incidents)

  return (
    <section className={styles.grid} aria-label="Сводная статистика">
      <article className={styles.card}>
        <span className={styles.label}>Всего инцидентов</span>
        <span className={styles.value}>{total}</span>
      </article>
      <article className={styles.card}>
        <span className={styles.label}>Активные</span>
        <span className={styles.value}>{active}</span>
      </article>
      <article className={styles.card}>
        <span className={styles.label}>Решённые</span>
        <span className={styles.value}>{resolved}</span>
      </article>
      <article className={`${styles.card} ${styles.cardCritical}`}>
        <span className={styles.label}>Критические</span>
        <span className={styles.value}>{critical}</span>
      </article>
    </section>
  )
}
