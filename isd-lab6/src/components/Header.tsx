import styles from './Header.module.css'

/**
 * Верхняя часть страницы: название продукта и короткое описание.
 * Не зависит от данных — удобно менять тексты в одном месте.
 */
export function Header() {
  return (
    <header className={styles.root}>
      <p className={styles.eyebrow}>Умный город</p>
      <h1>CityPulse Dashboard</h1>
      <p className={styles.subtitle}>
        Единая картина транспорта, коммунальных служб и безопасности.
      </p>
    </header>
  )
}
