import NoteInput from './components/NoteInput';
import NoteList from './components/NoteList';
import TotalNotes from './components/TotalNotes';
import { NotesProvider } from './context/NotesContext';

function App() {
  return (
    <NotesProvider>
      <div className="app-container">
        <h1 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Notes Dashboard</h1>
        
        <NoteInput />
        <NoteList />
        <TotalNotes />
      </div>
    </NotesProvider>
  );
}

export default App;