import React, {useState} from "react";

const NoteList = ({notes, onDeleteNote, onEditNote }) => {
    const[editMode,setEditMode] = useState(null);
    const[text,setText] = useState('');
    
     return (
    <div className="note-list">
      <h2>메모 목록</h2>
      <ul>
        {notes.map(note => (
          <li key={note.id} className="note-item">
            {editMode === note.id ? (
              <>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <button onClick={() => {
                  onEditNote(note.id, text);
                  setEditMode(null);
                }}>저장</button>
                <button onClick={() => setEditMode(null)}>취소</button>
              </>
            ) : (
              <>
                <div className="note-content">

                <p>{note.text}</p>
                <small className="note-date">{note.updatedAt || note.createdAt}</small>
                </div>
                <div className="button-group">

                <button onClick={() => {
                  setEditMode(note.id);
                  setText(note.text);
                }}>수정</button>
                <button onClick={() => onDeleteNote(note.id)}>삭제</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NoteList;