import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks";
import { fetchNotes, deleteNote } from "../store/notesSlice";
import { logout } from "../store/authSlice";

function DashboardPage() {
  const dispatch = useAppDispatch();
  const { items: notes, status } = useAppSelector((state) => state.notes);
  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    dispatch(fetchNotes());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <h1>Welcome, {user?.name}</h1>
        <div>
          <Link to="/new" className="btn-primary" style={{ marginRight: "0.5rem" }}>+ New Note</Link>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </header>

      {status === "loading" && <p>Loading notes…</p>}
      {notes.length === 0 && status === "succeeded" && <p>No notes yet. Create your first note!</p>}

      <div className="note-list">
        {notes.map((note) => (
          <div key={note._id} className="note-card">
            <h3>{note.title}</h3>
            <p>{note.content.substring(0, 150)}{note.content.length > 150 ? "…" : ""}</p>
            <small>Updated: {new Date(note.updatedAt).toLocaleDateString()}</small>
            <div className="actions">
              <Link to={`/edit/${note._id}`} className="btn-edit">Edit</Link>
              <button className="btn-delete" onClick={() => dispatch(deleteNote(note._id))}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardPage;
