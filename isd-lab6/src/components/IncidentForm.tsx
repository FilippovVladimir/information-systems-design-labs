import { type FormEvent, useState } from 'react'
import type { Incident, IncidentPriority, IncidentStatus, IncidentType } from '../types/incident'
import { createIncidentId } from '../utils/incidentsStorage'
import styles from './IncidentForm.module.css'

interface IncidentFormProps {
  onAdd: (incident: Incident) => void
}

const emptyForm = {
  title: '',
  type: 'Transport' as IncidentType,
  priority: 'Medium' as IncidentPriority,
  status: 'New' as IncidentStatus,
  district: '',
  description: '',
}

/**
 * Локальное состояние полей + сборка объекта Incident при отправке.
 */
export function IncidentForm({ onAdd }: IncidentFormProps) {
  const [form, setForm] = useState(emptyForm)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const title = form.title.trim()
    const district = form.district.trim()
    if (!title || !district) return

    const incident: Incident = {
      id: createIncidentId(),
      title,
      type: form.type,
      priority: form.priority,
      status: form.status,
      district,
      createdAt: new Date().toISOString(),
      description: form.description.trim() || '—',
    }
    onAdd(incident)
    setForm(emptyForm)
  }

  return (
    <section className={styles.section} aria-labelledby="incident-form-heading">
      <h2 id="incident-form-heading" className={styles.heading}>
        Новый инцидент
      </h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.grid}>
          <label className={styles.field}>
            <span>Название</span>
            <input
              required
              name="title"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Кратко опишите проблему"
              autoComplete="off"
            />
          </label>
          <label className={styles.field}>
            <span>Район</span>
            <input
              required
              name="district"
              value={form.district}
              onChange={(e) => setForm((f) => ({ ...f, district: e.target.value }))}
              placeholder="Например, Центральный"
              autoComplete="off"
            />
          </label>
          <label className={styles.field}>
            <span>Тип</span>
            <select
              name="type"
              value={form.type}
              onChange={(e) =>
                setForm((f) => ({ ...f, type: e.target.value as IncidentType }))
              }
            >
              <option value="Transport">Transport</option>
              <option value="Utilities">Utilities</option>
              <option value="Security">Security</option>
            </select>
          </label>
          <label className={styles.field}>
            <span>Приоритет</span>
            <select
              name="priority"
              value={form.priority}
              onChange={(e) =>
                setForm((f) => ({ ...f, priority: e.target.value as IncidentPriority }))
              }
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </label>
          <label className={styles.field}>
            <span>Статус</span>
            <select
              name="status"
              value={form.status}
              onChange={(e) =>
                setForm((f) => ({ ...f, status: e.target.value as IncidentStatus }))
              }
            >
              <option value="New">New</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </label>
          <label className={`${styles.field} ${styles.span2}`}>
            <span>Описание</span>
            <textarea
              name="description"
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              placeholder="Детали, адрес, контакты ответственных…"
            />
          </label>
        </div>
        <div className={styles.actions}>
          <button type="submit" className={styles.submit}>
            Добавить инцидент
          </button>
        </div>
      </form>
    </section>
  )
}
