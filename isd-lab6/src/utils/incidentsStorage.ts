/**
 * Работа со списком инцидентов в localStorage браузера.
 * Отдельного сервера нет — данные живут только у пользователя на машине.
 */

import { seedIncidents } from '../data/seedIncidents'
import type { Incident } from '../types/incident'

/** Ключ в localStorage (менять только осознанно — старые данные «отвяжутся»). */
export const INCIDENTS_STORAGE_KEY = 'citypulse-incidents'

export function loadIncidents(): Incident[] {
  try {
    const raw = localStorage.getItem(INCIDENTS_STORAGE_KEY)

    // Первый визит: записываем демо-данные и отдаём их же в интерфейс.
    if (raw === null) {
      saveIncidents(seedIncidents)
      return [...seedIncidents]
    }

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      saveIncidents(seedIncidents)
      return [...seedIncidents]
    }

    return parsed as Incident[]
  } catch {
    // Битый JSON — восстанавливаем демо-набор, чтобы приложение не «ломалось».
    saveIncidents(seedIncidents)
    return [...seedIncidents]
  }
}

export function saveIncidents(incidents: Incident[]): void {
  localStorage.setItem(INCIDENTS_STORAGE_KEY, JSON.stringify(incidents))
}

/** Уникальный id новой записи (без сторонних библиотек). */
export function createIncidentId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `inc-${Date.now()}-${Math.random().toString(16).slice(2)}`
}
