import { useEffect, useMemo, useState } from 'react'
import { Header } from './components/Header'
import { IncidentFilters } from './components/IncidentFilters'
import { IncidentForm } from './components/IncidentForm'
import { IncidentList } from './components/IncidentList'
import { StatsCards } from './components/StatsCards'
import type {
  Incident,
  IncidentStatusFilter,
  IncidentTypeFilter,
} from './types/incident'
import { filterIncidents } from './utils/filterIncidents'
import { loadIncidents, saveIncidents } from './utils/incidentsStorage'
import './App.css'

/**
 * Корневой компонент: хранит список инцидентов и настройки фильтров.
 * Сохранение в localStorage — побочный эффект при любом изменении списка.
 */
export default function App() {
  const [incidents, setIncidents] = useState<Incident[]>(() => loadIncidents())
  const [typeFilter, setTypeFilter] = useState<IncidentTypeFilter>('all')
  const [statusFilter, setStatusFilter] = useState<IncidentStatusFilter>('all')

  useEffect(() => {
    saveIncidents(incidents)
  }, [incidents])

  const filteredIncidents = useMemo(
    () => filterIncidents(incidents, typeFilter, statusFilter),
    [incidents, typeFilter, statusFilter],
  )

  function handleAddIncident(incident: Incident) {
    setIncidents((prev) => [incident, ...prev])
  }

  return (
    <div className="app">
      <Header />

      <StatsCards incidents={incidents} />

      <section className="panel" aria-labelledby="incidents-heading">
        <div className="panel-head">
          <h2 id="incidents-heading">Инциденты</h2>
          <IncidentFilters
            typeFilter={typeFilter}
            statusFilter={statusFilter}
            onTypeChange={setTypeFilter}
            onStatusChange={setStatusFilter}
          />
        </div>
        <IncidentList incidents={filteredIncidents} />
      </section>

      <IncidentForm onAdd={handleAddIncident} />
    </div>
  )
}
