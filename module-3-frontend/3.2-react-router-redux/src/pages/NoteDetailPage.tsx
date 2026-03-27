import { useParams, Link } from "react-router-dom";
import { useAppSelector } from "../hooks";
import { Note } from "../types";

function NoteDetailPage() {
  const { id } = useParams<{ id: string }>();
  const note = useAppSelector((state) => state.notes.items.find((n: Note) => n._id === id));

  if (!note) {
    return <p>Note not found. <Link to="/">Go back</Link></p>;
  }

  return (
    <div>
      <Link to="/">&larr; Back to Notes</Link>
      <h1>{note.title}</h1>
      <p style={{ whiteSpace: "pre-wrap", marginTop: "1rem" }}>{note.content}</p>
      <small>Last updated: {new Date(note.updatedAt).toLocaleString()}</small>
      <div style={{ marginTop: "1rem" }}>
        <Link to={`/edit/${note._id}`} className="btn-edit">Edit</Link>
      </div>
    </div>
  );
}

export default NoteDetailPage;
