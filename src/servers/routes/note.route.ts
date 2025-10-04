// Import libraries
import { Server, Response } from "miragejs";

// Import constants
import { APIS } from "@constants/api";

// Import types
import type { TNote } from "types/note-type";
import type {
  TCreateNoteRequest,
  TCreateNoteResponse,
  TDeleteNoteResponse,
  TFetchNotesResponse,
  TGetNoteResponse,
  TUpdateNoteRequest,
  TUpdateNoteResponse,
} from "types/api/note-api-type";

// Import types
export const postRoutes = (server: Server) => {
  server.get(
    APIS.NOTE.FETCH.route,
    (schema): TFetchNotesResponse | Response => {
      // const page : number = parseInt(request.queryParams.page) || 1; // Default to page 1
      const notes = schema.db.notes as TNote[]; // Get all vehicles

      return {
        data: notes,
        isSuccess: true,
        message: "Successfully fetched notes",
      };
    }
  );

  server.patch(
    APIS.NOTE.UPDATE.route,
    async (schema, request): Promise<TUpdateNoteResponse | Response> => {
      const postId = request.params.id; // Extract vehicle ID from URL
      const attrs = JSON.parse(request.requestBody) as TUpdateNoteRequest; // Get the data from request body
      // @ts-expect-error Mirage js typescript issue
      const note = schema.notes.findBy({ id: postId });

      await new Promise<void>((resolve) => {
        setTimeout(() => {
          resolve();
        }, 1000);
      });

      if (note) {
        // Update the note with the new data
        note.update(attrs);
        // Return the updated vehicle
        return {
          data: note,
          isSuccess: true,
          message: "Successfully updated note",
        };
      } else {
        // If vehicle not found, return a 404 response
        return new Response(404, {}, { errors: ["Note not found"] });
      }
    }
  );

  server.post(
    APIS.NOTE.CREATE.route,
    (schema, request): TCreateNoteResponse | Response => {
      const body = JSON.parse(request.requestBody) as TCreateNoteRequest;

      // @ts-expect-error Mirage js typescript issue
      const notes = schema.notes as TNote[];

      const now = new Date();

      const data: TNote = {
        ...body,
        id: notes.length,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
      };

      server.db.notes.insert(data);

      return {
        data,
        isSuccess: true,
        message: "Successfully created new note",
      };
    }
  );

  server.get(APIS.NOTE.GET.route, (_, request): TGetNoteResponse | Response => {
    const id = request.params.id;

    const result = server.db.notes.findBy({ id }) as TNote;

    if (result) {
      return {
        data: result,
      };
    } else {
      return new Response(
        404,
        {},
        {
          error: `Note with id ${id} is not found`,
        }
      );
    }
  });

  server.delete(
    APIS.NOTE.DELETE.route,
    (schema, request): TDeleteNoteResponse | Response => {
      const id = request.params.id;

      // @ts-expect-error Ignore for now
      const result = schema.notes.findBy({ id });

      if (result) {
        result.destroy();

        return {
          isSuccess: true,
          message: `Successfully deleted note with id ${id}`,
        };
      } else {
        return new Response(
          404,
          {},
          {
            error: `Failed to delete note with id ${id} is not found`,
          }
        );
      }
    }
  );
};

export default postRoutes;
