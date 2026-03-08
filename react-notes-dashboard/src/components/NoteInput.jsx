import { useState, useRef, useEffect } from 'react';
import { useNotes } from '../context/NotesContext';

export default function NoteInput() {
  const [input, setInput] = useState('');
  const inputRef = useRef(null);
  const { addNote } = useNotes();

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    addNote(input);
    setInput('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: '1.5rem',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px',
        flexWrap: 'wrap',
      }}
    >
      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Write a new note..."
        style={{ padding: '8px', width: '300px', maxWidth: '100%' }}
      />
      <button type="submit" style={{ padding: '8px 16px' }}>
        Add Note
      </button>
    </form>
  );
}