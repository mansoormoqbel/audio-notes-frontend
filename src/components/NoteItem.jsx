import React from 'react';


export default function NoteItem({ note, onDeleted }) {
const url = `http://localhost:8000/storage/audio/${note.filename}`;


async function handleDelete() {
const res = await fetch(`http://localhost:8000/api/notes/${note.id}`, { method: 'DELETE' });
if (res.ok) onDeleted && onDeleted();
}


return (
<div style={{ border: '1px solid #ddd', padding: 10, marginBottom: 8 }}>
<h4>{note.title || 'بدون عنوان'}</h4>
<audio controls src={url}></audio>
<div>
<a href={url} download>تحميل</a>
<button onClick={handleDelete}>حذف</button>
</div>
</div>
);
}