import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Note } from "../types";

const API_URL = "/api/notes";

interface NotesState {
  items: Note[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: NotesState = {
  items: [],
  status: "idle",
  error: null,
};

// Async thunks
export const fetchNotes = createAsyncThunk("notes/fetchNotes", async () => {
  const res = await fetch(API_URL);
  return (await res.json()) as Note[];
});

export const createNote = createAsyncThunk(
  "notes/createNote",
  async (payload: { title: string; content: string }) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return (await res.json()) as Note;
  }
);

export const updateNote = createAsyncThunk(
  "notes/updateNote",
  async (payload: { id: string; title: string; content: string }) => {
    const res = await fetch(`${API_URL}/${payload.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: payload.title, content: payload.content }),
    });
    return (await res.json()) as Note;
  }
);

export const deleteNote = createAsyncThunk("notes/deleteNote", async (id: string) => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return id;
});

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchNotes.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchNotes.fulfilled, (state, action: PayloadAction<Note[]>) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchNotes.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to fetch notes";
      })
      // Create
      .addCase(createNote.fulfilled, (state, action: PayloadAction<Note>) => {
        state.items.unshift(action.payload);
      })
      // Update
      .addCase(updateNote.fulfilled, (state, action: PayloadAction<Note>) => {
        const idx = state.items.findIndex((n) => n._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      // Delete
      .addCase(deleteNote.fulfilled, (state, action: PayloadAction<string>) => {
        state.items = state.items.filter((n) => n._id !== action.payload);
      });
  },
});

export default notesSlice.reducer;
