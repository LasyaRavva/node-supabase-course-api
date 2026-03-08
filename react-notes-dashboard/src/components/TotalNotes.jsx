import { useMemo } from 'react';
import { useNotes } from '../context/NotesContext';

export default function TotalNotes() {
  const { notes } = useNotes();

  const total = useMemo(() => notes.length, [notes]);

  return (
    <p style={{ fontWeight: 'bold', marginTop: '1.5rem' }}>
      Total notes: {total}
    </p>
  );
}