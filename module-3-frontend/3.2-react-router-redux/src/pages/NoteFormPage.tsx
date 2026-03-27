import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks";
import { createNote, updateNote } from "../store/notesSlice";
import { Note } from "../types";

function NoteFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const existingNote = useAppSelector((state) =>
    id ? state.notes.items.find((n: Note) => n._id === id) : undefined
  );

  const [title, setTitle] = useState(existingNote?.title || "");
  const [content, setContent] = useState(existingNote?.content || "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    if (id && existingNote) {
      await dispatch(updateNote({ id, title: title.trim(), content: content.trim() }));
    } else {
      await dispatch(createNote({ title: title.trim(), content: content.trim() }));
    }
    navigate("/");
  };

  return (
    <div>
      <h1>{id ? "Edit Note" : "New Note"}</h1>
      <form className="note-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit">{id ? "Update" : "Create"}</button>
        <button type="button" onClick={() => navigate("/")} style={{ background: "#999" }}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default NoteFormPage;
