import React, { useEffect, useState } from 'react';
import NoteItem from './NoteItem';


export default function NotesList() {
    const [notes, setNotes] = useState([]);


    useEffect(() => {
    fetchNotes();
    }, []);


    async function fetchNotes() {
    const res = await fetch('http://localhost:8000/api/notes');
    const data = await res.json();
    setNotes(data);
    }


    return (
        <div>
            {notes.map(n => (
            <NoteItem key={n.id} note={n} onDeleted={() => fetchNotes()} />
            ))}
        </div>
    );
}