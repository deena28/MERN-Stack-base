import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks";
import { fetchNotes, deleteNote } from "../store/notesSlice";
import { Note } from "../types";

function NotesListPage() {
  const dispatch = useAppDispatch();
  const { items: notes, status } = useAppSelector((state) => state.notes);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchNotes());
    }
  }, [status, dispatch]);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>My Notes</h1>
        <Link to="/new" className="btn-primary">+ New Note</Link>
      </div>
      {status === "loading" && <p>Loading…</p>}
      {notes.length === 0 && status === "succeeded" && <p>No notes yet.</p>}
      <div className="note-list">
        {notes.map((note: Note) => (
          <div key={note._id} className="note-card">
            <h3><Link to={`/notes/${note._id}`}>{note.title}</Link></h3>
            <p>{note.content.substring(0, 120)}…</p>
            <div className="actions">
              <Link to={`/edit/${note._id}`} className="btn-edit">Edit</Link>
              <button className="btn-delete" onClick={() => dispatch(deleteNote(note._id))}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NotesListPage;
