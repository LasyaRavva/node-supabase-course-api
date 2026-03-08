import { useNotes } from '../context/NotesContext';

export default function NoteList() {
  const { notes, selectedNoteId, selectNote } = useNotes();

  if (notes.length === 0) {
    return <p style={{ color: '#777' }}>No notes yet. Add your first note!</p>;
  }

  return (
    <div>
      {notes.map(note => (
        <div
          key={note.id}
          onClick={() => selectNote(note.id)}
          style={{
            padding: '12px',
            margin: '8px 0',
            border: '1px solid #ddd',
            borderRadius: '4px',
            backgroundColor: note.id === selectedNoteId ? '#e6f3ff' : 'white',
            cursor: 'pointer',
          }}
        >
          <p style={{ margin: 0 }}>{note.text}</p>
          <small style={{ color: '#777' }}>
            {new Date(note.createdAt).toLocaleString()}
          </small>
        </div>
      ))}
    </div>
  );
}