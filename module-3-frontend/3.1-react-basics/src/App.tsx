import { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import { Note } from "./types";

const API_URL = "/api/notes";

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const fetchNotes = async () => {
    const res = await fetch(API_URL);
    const data: Note[] = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleCreate = async (title: string, content: string) => {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    fetchNotes();
  };

  const handleUpdate = async (id: string, title: string, content: string) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    setEditingNote(null);
    fetchNotes();
  };

  const handleDelete = async (id: string) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchNotes();
  };

  return (
    <div className="app">
      <h1>Note Taking App</h1>
      <NoteForm
        onSubmit={editingNote
          ? (title, content) => handleUpdate(editingNote._id, title, content)
          : handleCreate
        }
        initialTitle={editingNote?.title || ""}
        initialContent={editingNote?.content || ""}
        isEditing={!!editingNote}
        onCancel={() => setEditingNote(null)}
      />
      <NoteList
        notes={notes}
        onEdit={setEditingNote}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
