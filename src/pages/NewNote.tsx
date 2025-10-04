// Import libraries
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Import components
import NoteForm from "@components/Note/NoteForm";

// Import hooks
import { useMarkdown } from "@hooks/useMarkdown";

// Import types
import type {
  TCreateNoteRequest,
  TCreateNoteResponse,
  TFetchNotesResponse,
} from "types/api/note-api-type";

// Import services
import { createNote } from "@services/note.service";

// Import constants
import { MUTATION_KEY, QUERY_KEY } from "@constants/query";

// Import hooks
import { useMemo } from "react";
import { useMessage } from "@hooks/useMessage";

const NewNote = () => {
  const { isRenderMarkdown } = useMarkdown();

  const queryClient = useQueryClient();

  const { showMessage } = useMessage();

  const { status, mutate: createNoteMutation } = useMutation<
    TCreateNoteResponse,
    Error,
    TCreateNoteRequest
  >({
    mutationKey: [MUTATION_KEY.NOTE.UPDATE],
    mutationFn: (data) => createNote(data),
    onSuccess: ({ data }) => {
      // showMessage("Successfully synced vehicles", "success");
      showMessage("Successfully created note.");

      const queryData = queryClient.getQueryData([
        QUERY_KEY.NOTE.FETCH,
      ]) as TFetchNotesResponse;

      if (queryData) {
        const copy = JSON.parse(
          JSON.stringify(queryData)
        ) as TFetchNotesResponse;

        copy.data.push(data);

        queryClient.setQueryData([QUERY_KEY.NOTE.FETCH], copy);
      } else {
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.NOTE.FETCH],
        });
      }
    },
    onError: (error) => {
      showMessage(error?.message || "Failed to create custom car car");
    },
  });

  const isCreating = useMemo(() => {
    return status === "pending";
  }, [status]);

  return (
    <div className="p-4 flex">
      <div className="w-full">
        <NoteForm
          disabled={isCreating}
          isRenderMarkdown={isRenderMarkdown}
          onSubmit={({ content, title, tags }) => {
            createNoteMutation({
              content,
              title,
              authorId: 1,
              tags,
            });
          }}
          loading={isCreating}
        />
      </div>
    </div>
  );
};

export default NewNote;
