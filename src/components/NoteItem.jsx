import React from 'react';
import './NoteItem.css'; 
const NoteItem = ({ note, onEdit }) => (
  <div className="NoteItem-card">
    <h4>{note.title}</h4>
    <p>{note.desc}</p>
    <button onClick={onEdit}>Edit</button>
  </div>
);

export default NoteItem;