import axios from "axios";
import type { NoteResponse, NoteCreate, Note } from "../types/note";

const BASE_URL = "https://notehub-public.goit.study/api/notes"

export async function fetchNotes (page = 1, perPage = 12, search=''): Promise<NoteResponse> {
  const params: Record<string, string | number> = {
    page,
    perPage,
  };

  if (search.trim()) {
    params.search = search.trim();
  }
  console.log("Request params:", params);
  const response = await axios.get<NoteResponse>(BASE_URL, {
    params,
    headers: {
        Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
    },
  });
  return response.data;
}

export async function createNote(note: NoteCreate): Promise<Note> {
  const response = await axios.post(BASE_URL, note, {
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
  }
  });
  return response.data;
}

export async function deleteNote(id:string) {
  const url = `${BASE_URL}/${id}`;

  const response= await axios.delete<NoteResponse>(url, {
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
    },
  });

  return response.data;
}