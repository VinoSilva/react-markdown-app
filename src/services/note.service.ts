// Import libraries
import type { AxiosResponse } from "axios";

// Import types
import type {
  TCreateNoteRequest,
  TCreateNoteResponse,
  TDeleteNoteResponse,
  TFetchNotesResponse,
  TGetNoteResponse,
  TUpdateNoteRequest,
  TUpdateNoteResponse,
} from "types/api/note-api-type";

// Import constants
import { APIS } from "@constants/api";
import axios from "axios";

export const fetchNotes = async () => {
  const res = await axios.get<null, AxiosResponse<TFetchNotesResponse>>(
    APIS.NOTE.FETCH.route
  );

  return res.data;
};

export const getNote = async (id: string) => {
  const res = await axios.get<null, AxiosResponse<TGetNoteResponse>>(
    APIS.NOTE.GET.route.replace(":id", id)
  );

  return res.data;
};

export const createNote = async (data: TCreateNoteRequest) => {
  const res = await axios.post<
    TCreateNoteRequest,
    AxiosResponse<TCreateNoteResponse>
  >(APIS.NOTE.CREATE.route, data);

  return res.data;
};

export const updateNote = async (id: string, data: TUpdateNoteRequest) => {
  const res = await axios.patch<
    TUpdateNoteRequest,
    AxiosResponse<TUpdateNoteResponse>
  >(APIS.NOTE.UPDATE.route.replace(":id", id), data);

  return res.data;
};

export const deleteNote = async (id: string) => {
  const res = await axios.delete<null, AxiosResponse<TDeleteNoteResponse>>(
    APIS.NOTE.DELETE.route.replace(":id", id)
  );

  return res.data;
};
