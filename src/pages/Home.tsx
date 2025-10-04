// Import libraries
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
import {
  AiFillPlayCircle,
  AiFillPauseCircle,
  AiFillPlusCircle,
  AiOutlineMenu,
  AiFillDelete,
} from "react-icons/ai";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

// Import components
import Navbar from "@components/Home/Navbar";

// Import services
import { deleteNote, fetchNotes } from "@services/note.service";

// Import constants
import { ROUTES } from "@constants/route";
import { MUTATION_KEY, QUERY_KEY } from "@constants/query";

// Import hooks
import { useBoolean } from "@hooks/useToggle";
import { useMarkdown } from "@hooks/useMarkdown";

// Import components
import IconButton from "@components/shared/IconButton";

// Import type
import type {
  TDeleteNoteResponse,
  TFetchNotesResponse,
} from "types/api/note-api-type";

// Import hooks
import { useMessage } from "@hooks/useMessage";
import Tooltip from "@components/shared/Tooltip";
import Tag from "@components/shared/Tag";

const Home = () => {
  const { isRenderMarkdown, toggleRenderMarkdown } = useMarkdown();

  const { showMessage } = useMessage();

  const queryClient = useQueryClient();

  const navigate = useNavigate();

  const path = useLocation();

  const { toggle: toggleNavbarVisibility, value: navbarVisible } =
    useBoolean(true);

  const { data } = useQuery({
    queryKey: [QUERY_KEY.NOTE.FETCH],
    queryFn: () => fetchNotes(),
  });

  const { mutate: deleteNoteMutation } = useMutation<
    TDeleteNoteResponse,
    Error,
    { id: number }
  >({
    mutationKey: [MUTATION_KEY.NOTE.DELETE],
    mutationFn: ({ id }) => deleteNote(id.toString()),
    onSuccess: (_, { id }) => {
      // showMessage("Successfully synced vehicles", "success");
      showMessage("Successfully deleted note.");

      const queryData = queryClient.getQueryData([
        QUERY_KEY.NOTE.FETCH,
      ]) as TFetchNotesResponse;

      if (queryData) {
        const copy = JSON.parse(
          JSON.stringify(queryData)
        ) as TFetchNotesResponse;

        copy.data = copy.data.filter((el) => el.id !== id);

        queryClient.setQueryData([QUERY_KEY.NOTE.FETCH], copy);
      } else {
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.NOTE.FETCH],
        });
      }

      if (path.pathname === ROUTES.NOTE.replace(":id", id.toString())) {
        navigate(ROUTES.HOME);
      }
    },
    onError: (error) => {
      showMessage(error?.message || "Failed to create custom car car");
    },
  });

  const navbarItems = useMemo(() => {
    if (!data?.data?.length) return [];

    return data.data.map(({ id, title, tags }) => ({
      path: ROUTES.NOTE.replace(":id", id.toString()),
      title,
      children: (
        <Tooltip content={"Delete note"}>
          <IconButton
            className="text-blue-500"
            icon={<AiFillDelete />}
            onClick={(e) => {
              e.stopPropagation();
              deleteNoteMutation({ id });
            }}
          />
        </Tooltip>
      ),
      bottom: (
        <div className="flex flex-wrap gap-2">
          {tags.map((val) => (
            <Tag key={`${id}-${val}`}>{val}</Tag>
          ))}
        </div>
      ),
    }));
  }, [data, deleteNoteMutation]);

  return (
    <div className="flex">
      <Navbar
        visible={navbarVisible}
        top={
          <div className="flex justify-between w-full">
            <IconButton
              onClick={() => {
                toggleNavbarVisibility();
              }}
              icon={<AiOutlineMenu />}
            />
            <Tooltip content={"Add new note"}>
              <button
                onClick={() => {
                  navigate(ROUTES.NEW_NOTE);
                }}
                className="cursor-pointer h-8 w-8 hover:bg-slate-300 flex justify-center items-center rounded-md"
              >
                <AiFillPlusCircle className="text-blue-500 text-2xl" />
              </button>
            </Tooltip>
          </div>
        }
        items={navbarItems}
      />
      <div className="flex-1">
        <div className="py-2 px-2 border-b-[1px] border-slate-300 w-full flex justify-between">
          <button
            onClick={() => {
              toggleNavbarVisibility();
            }}
            className={`cursor-pointer h-8 ${
              navbarVisible ? "invisible" : "visible"
            } w-8 hover:bg-slate-300 flex justify-center items-center rounded-md`}
          >
            <AiOutlineMenu />
          </button>
          <Tooltip
            content={isRenderMarkdown ? "Show markdown" : "Hide markdown"}
          >
            <button
              onClick={() => {
                toggleRenderMarkdown();
              }}
              className={`cursor-pointer h-8 w-8 hover:bg-slate-300 flex justify-center items-center rounded-md`}
            >
              {isRenderMarkdown ? (
                <AiFillPauseCircle className="text-blue-500 text-2xl" />
              ) : (
                <AiFillPlayCircle className="text-blue-500 text-2xl" />
              )}
            </button>
          </Tooltip>
        </div>
        <div className="h-full">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Home;
