import { ApplicationsProvider } from './context/ApplicationsContext'
import Board from './pages/Board'
import './App.css'

function App() {
  return (
    <ApplicationsProvider>
      <Board />
    </ApplicationsProvider>
  )
}

export default App