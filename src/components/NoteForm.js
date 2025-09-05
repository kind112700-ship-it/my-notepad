import React,{useState} from "react";

const NoteForm = ({onAddNote}) =>{
    const [noteText, setNoteText] = useState('');

    const handleSubmit = (e) =>{
        e.preventDefault();
        if(!noteText.trim()){
            alert('메모 내용을 입력해주세요.');
            return;
        }
        onAddNote(noteText);
        setNoteText('');
    };
    
    return(
        <div className = "note-form">
            <h2>새 메모 작성</h2>
            <form onSubmit = {handleSubmit}>
                <textarea
                placeholder = "메모를 입력하세요."
                value = {noteText}
                onChange={(e) => setNoteText(e.target.value)}
                />
                <button type = "submit">추가</button>
            </form>
        </div>
    );
};

export default NoteForm;