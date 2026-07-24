import { useState } from 'react'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { useApplications } from '../context/ApplicationsContext'
import ApplicationCard from '../components/ApplicationCard'
import ApplicationModal from '../components/ApplicationModal'

function Board() {
  const {
    columns,
    applications,
    columnOrder,
    moveApplication,
    addApplication,
    updateApplication,
    deleteApplication,
  } = useApplications()

  const [modalOpen, setModalOpen] = useState(false)
  const [editingApp, setEditingApp] = useState(null)

  const onDragEnd = (result) => {
    const { source, destination, draggableId } = result
    moveApplication(source, destination, draggableId)
  }

  const openAddModal = () => {
    setEditingApp(null)
    setModalOpen(true)
  }

  const openEditModal = (app) => {
    setEditingApp(app)
    setModalOpen(true)
  }

  const handleSave = (data) => {
    if (editingApp) {
      updateApplication(editingApp.id, data)
    } else {
      addApplication(data)
    }
    setModalOpen(false)
  }

  return (
    <div className="board-page">
      <div className="board-header">
        <div>
          <p className="eyebrow">Job Search</p>
          <h1>Application Tracker</h1>
        </div>
        <button className="add-app-btn" onClick={openAddModal}>+ Add Application</button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="board">
          {columnOrder.map((columnId) => {
            const column = columns[columnId]
            const apps = column.appIds.map((id) => applications[id])

            return (
              <div className={`column column-${column.id}`} key={column.id}>
                <div className="column-header">
                  <h2>{column.title}</h2>
                  <span className="count-badge">{apps.length}</span>
                </div>
                <Droppable droppableId={column.id}>
                  {(provided, snapshot) => (
                    <div
                      className={`app-list ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                    >
                      {apps.length === 0 && (
                        <p className="empty-state">No applications</p>
                      )}
                      {apps.map((app, index) => (
                        <Draggable key={app.id} draggableId={app.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={snapshot.isDragging ? 'dragging' : ''}
                            >
                              <ApplicationCard
                                application={app}
                                onEdit={() => openEditModal(app)}
                                onDelete={() => deleteApplication(app.id, column.id)}
                              />
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            )
          })}
        </div>
      </DragDropContext>

      {modalOpen && (
        <ApplicationModal
          initialData={editingApp}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  )
}

export default Board