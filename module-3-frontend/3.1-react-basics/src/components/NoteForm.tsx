import { useState, useEffect } from "react";

interface NoteFormProps {
  onSubmit: (title: string, content: string) => void;
  initialTitle?: string;
  initialContent?: string;
  isEditing?: boolean;
  onCancel?: () => void;
}

function NoteForm({ onSubmit, initialTitle = "", initialContent = "", isEditing = false, onCancel }: NoteFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);

  useEffect(() => {
    setTitle(initialTitle);
    setContent(initialContent);
  }, [initialTitle, initialContent]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onSubmit(title.trim(), content.trim());
    setTitle("");
    setContent("");
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Note content..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button type="submit">{isEditing ? "Update Note" : "Add Note"}</button>
      {isEditing && onCancel && (
        <button type="button" onClick={onCancel} style={{ background: "#999" }}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default NoteForm;
