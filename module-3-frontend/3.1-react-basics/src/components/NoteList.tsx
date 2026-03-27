import { Note } from "../types";

interface NoteListProps {
  notes: Note[];
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

function NoteList({ notes, onEdit, onDelete }: NoteListProps) {
  if (notes.length === 0) {
    return <p style={{ textAlign: "center", color: "#999" }}>No notes yet. Create one above!</p>;
  }

  return (
    <div className="note-list">
      {notes.map((note) => (
        <div key={note._id} className="note-card">
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <small>Updated: {new Date(note.updatedAt).toLocaleDateString()}</small>
          <div className="actions">
            <button className="btn-edit" onClick={() => onEdit(note)}>Edit</button>
            <button className="btn-delete" onClick={() => onDelete(note._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default NoteList;
