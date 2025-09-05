import React, {useState} from 'react';
import NoteList from './components/NoteList';
import NoteForm from './components/NoteForm';
import './App.css';

function App() {
  const[notes, setNotes] = useState([
    {id :1, text:'첫번째메모입니다.' , createdAt: '2025.09.05 09:45' },
    {id :2, text:'React로 메모장 만들기', createdAt: '2025.09.05 09:45'},
  ]);

  const handleAddNote = (newNoteText) => {
    const newId = notes.length > 0 ? Math.max(...notes.map(note => note.id)) + 1 : 1;

    const newNote = {
    id:newId,
    text:newNoteText,
    createdAt: new Date().toLocaleString() // 현재날짜와 시간
  };
    setNotes([...notes, newNote]);
  };
 
  const handleEditNote = (id, updatedText) => {
  const updatedTime = new Date().toLocaleString();

  setNotes(notes.map(note =>
    note.id === id
      ? { ...note, text: updatedText, updatedAt: updatedTime } // 수정 시간은 updatedAt에 저장
      : note
  ));
};


  const handleDeleteNote = (id) =>{
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div className="App">
      <header className="App-header">
       <h1>나의 메모장</h1>
      </header>
      <main>
        <NoteForm onAddNote={handleAddNote} />        
        <NoteList notes={notes} onDeleteNote={handleDeleteNote} onEditNote={handleEditNote} />
      </main>
    </div>
  );
}

export default App;
