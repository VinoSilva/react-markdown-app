// Import libraries
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

// Import components
import NoteForm from "@components/Note/NoteForm";

// Import constants
import { MUTATION_KEY, QUERY_KEY } from "@constants/query";

// Import services
import { getNote, updateNote } from "@services/note.service";
import { useMemo } from "react";
import type {
  TFetchNotesResponse,
  TUpdateNoteRequest,
  TUpdateNoteResponse,
} from "types/api/note-api-type";

// Import hooks
import { useMarkdown } from "@hooks/useMarkdown";
import Loading from "@components/shared/Loading";
import { useMessage } from "@hooks/useMessage";

const Note = () => {
  const { id } = useParams<{ id: string }>();
  const { isRenderMarkdown } = useMarkdown();

  const { showMessage } = useMessage();

  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: [QUERY_KEY.NOTE.GET, id],
    queryFn: () => getNote(id || ""),
    enabled: !!id,
    select: (data) => {
      return data?.data;
    },
  });

  const { status, mutate: updateNoteMutation } = useMutation<
    TUpdateNoteResponse,
    Error,
    TUpdateNoteRequest
  >({
    mutationKey: [MUTATION_KEY.NOTE.UPDATE],
    mutationFn: (data) => updateNote(id || "", data),
    onSuccess: ({ data }) => {
      // showMessage("Successfully synced vehicles", "success");
      showMessage("Successfully updated note");

      queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.NOTE.GET, id],
      });

      const queryData = queryClient.getQueryData([
        QUERY_KEY.NOTE.FETCH,
      ]) as TFetchNotesResponse;

      if (queryData) {
        const copy = JSON.parse(
          JSON.stringify(queryData)
        ) as TFetchNotesResponse;

        const index = copy.data.findIndex((el) => el.id.toString() === id);

        if (index !== -1) {
          copy.data[index] = {
            ...data,
          };

          queryClient.setQueryData([QUERY_KEY.NOTE.FETCH], copy);
        }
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

  const isUpdating = useMemo(() => {
    return status === "pending";
  }, [status]);

  return (
    <div className="p-4 flex h-full">
      <div className="w-full h-full">
        {isLoading ? (
          <div className="w-full h-full flex justify-center">
            <Loading variant="2xl" />
          </div>
        ) : (
          <NoteForm
            initialValues={{
              content: data?.content || "",
              title: data?.title || "",
              tags: data?.tags || [],
            }}
            key={data?.id || "note-form"}
            onSubmit={(data) => {
              updateNoteMutation(data);
            }}
            disabled={isUpdating}
            isRenderMarkdown={isRenderMarkdown}
            loading={isUpdating}
          />
        )}
      </div>
    </div>
  );
};

export default Note;
