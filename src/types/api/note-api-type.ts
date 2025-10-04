// Import type
import type { TNote } from "types/note-type";

export type TFetchNotesResponse = {
  data: TNote[];
  isSuccess: boolean;
  message: string;
};

export type TGetNoteResponse = {
  data: TNote;
};

export type TDeleteNoteResponse = {
  isSuccess: boolean;
  message: string;
};

export type TUpdateNoteRequest = {
  content: string;
};

export type TUpdateNoteResponse = {
  isSuccess: boolean;
  message: string;
  data: TNote;
};

export type TCreateNoteRequest = {
  authorId: number;
  title: string;
  content: string;
  tags: string[]; // Array of tags associated with the post, e.g., ['React', 'Web Development']
};

export type TCreateNoteResponse = {
  isSuccess: boolean;
  message: string;
  data: TNote;
};
