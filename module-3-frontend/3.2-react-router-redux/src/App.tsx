import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotesListPage from "./pages/NotesListPage";
import NoteDetailPage from "./pages/NoteDetailPage";
import NoteFormPage from "./pages/NoteFormPage";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<NotesListPage />} />
          <Route path="/notes/:id" element={<NoteDetailPage />} />
          <Route path="/new" element={<NoteFormPage />} />
          <Route path="/edit/:id" element={<NoteFormPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
