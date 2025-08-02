import React, { useState } from 'react';
import NoteItem from './NoteItem';
import './Notes.css';

const Notes = ({ username }) => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle]   = useState('');
  const [desc, setDesc]     = useState('');
  const [editIdx, setEditIdx] = useState(null);

  const handleSave = () => {
    const newNote = { title, desc };
    if (editIdx !== null) {
      const updated = [...notes];
      updated[editIdx] = newNote;
      setNotes(updated);
      setEditIdx(null);
    } else {
      setNotes([...notes, newNote]);
    }
    setTitle('');
    setDesc('');
  };

  const handleEdit = idx => {
    setTitle(notes[idx].title);
    setDesc(notes[idx].desc);
    setEditIdx(idx);
  };

  return (
    <div className="Notes-container">
      <h2>Welcome, {username}</h2>

      <div className="Notes-form">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={desc}
          onChange={e => setDesc(e.target.value)}
        />
        <button onClick={handleSave}>
          {editIdx !== null ? 'Update Note' : 'Save Note'}
        </button>
      </div>

      <h3>Your Notes</h3>
      <div className="Notes-list">
        {notes.map((note, idx) => (
          <NoteItem
            key={idx}
            note={note}
            onEdit={() => handleEdit(idx)}
          />
        ))}
      </div>
    </div>
  );
};

export default Notes;