import { createContext, useContext, useState } from 'react'
import { initialColumns, initialApplications, columnOrder } from '../data/initialData'

const ApplicationsContext = createContext()

export function useApplications() {
  return useContext(ApplicationsContext)
}

export function ApplicationsProvider({ children }) {
  const [columns, setColumns] = useState(initialColumns)
  const [applications, setApplications] = useState(initialApplications)

  const moveApplication = (source, destination, draggableId) => {
    if (!destination) return
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return
    }

    const startColumn = columns[source.droppableId]
    const finishColumn = columns[destination.droppableId]

    if (startColumn === finishColumn) {
      const newAppIds = Array.from(startColumn.appIds)
      newAppIds.splice(source.index, 1)
      newAppIds.splice(destination.index, 0, draggableId)
      setColumns({ ...columns, [startColumn.id]: { ...startColumn, appIds: newAppIds } })
      return
    }

    const startAppIds = Array.from(startColumn.appIds)
    startAppIds.splice(source.index, 1)

    const finishAppIds = Array.from(finishColumn.appIds)
    finishAppIds.splice(destination.index, 0, draggableId)

    setColumns({
      ...columns,
      [startColumn.id]: { ...startColumn, appIds: startAppIds },
      [finishColumn.id]: { ...finishColumn, appIds: finishAppIds },
    })
  }

  const addApplication = (data) => {
    const newId = `app-${Date.now()}`
    const newApp = { id: newId, ...data }

    setApplications({ ...applications, [newId]: newApp })

    const appliedColumn = columns.applied
    setColumns({
      ...columns,
      applied: { ...appliedColumn, appIds: [...appliedColumn.appIds, newId] },
    })
  }

  const updateApplication = (id, data) => {
    setApplications({ ...applications, [id]: { ...applications[id], ...data } })
  }

  const deleteApplication = (id, columnId) => {
    const column = columns[columnId]
    setColumns({
      ...columns,
      [columnId]: { ...column, appIds: column.appIds.filter((appId) => appId !== id) },
    })
    const remaining = { ...applications }
    delete remaining[id]
    setApplications(remaining)
  }

  const value = {
    columns,
    applications,
    columnOrder,
    moveApplication,
    addApplication,
    updateApplication,
    deleteApplication,
  }

  return <ApplicationsContext.Provider value={value}>{children}</ApplicationsContext.Provider>
}