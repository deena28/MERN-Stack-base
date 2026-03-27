import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "./index";

interface Note {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

interface NotesState {
  items: Note[];
  status: "idle" | "loading" | "succeeded" | "failed";
}

const initialState: NotesState = { items: [], status: "idle" };

function getAuthHeaders(getState: () => unknown) {
  const state = getState() as RootState;
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${state.auth.token}`,
  };
}

export const fetchNotes = createAsyncThunk("notes/fetch", async (_, { getState }) => {
  const res = await fetch("/api/notes", { headers: getAuthHeaders(getState) });
  return (await res.json()) as Note[];
});

export const createNote = createAsyncThunk(
  "notes/create",
  async (payload: { title: string; content: string }, { getState }) => {
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: getAuthHeaders(getState),
      body: JSON.stringify(payload),
    });
    return (await res.json()) as Note;
  }
);

export const updateNote = createAsyncThunk(
  "notes/update",
  async (payload: { id: string; title: string; content: string }, { getState }) => {
    const res = await fetch(`/api/notes/${payload.id}`, {
      method: "PUT",
      headers: getAuthHeaders(getState),
      body: JSON.stringify({ title: payload.title, content: payload.content }),
    });
    return (await res.json()) as Note;
  }
);

export const deleteNote = createAsyncThunk("notes/delete", async (id: string, { getState }) => {
  await fetch(`/api/notes/${id}`, { method: "DELETE", headers: getAuthHeaders(getState) });
  return id;
});

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    clearNotes(state) { state.items = []; state.status = "idle"; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotes.pending, (state) => { state.status = "loading"; })
      .addCase(fetchNotes.fulfilled, (state, action: PayloadAction<Note[]>) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(createNote.fulfilled, (state, action: PayloadAction<Note>) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateNote.fulfilled, (state, action: PayloadAction<Note>) => {
        const idx = state.items.findIndex((n) => n._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteNote.fulfilled, (state, action: PayloadAction<string>) => {
        state.items = state.items.filter((n) => n._id !== action.payload);
      });
  },
});

export const { clearNotes } = notesSlice.actions;
export default notesSlice.reducer;
