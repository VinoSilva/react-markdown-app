// Import libraries
import { createServer, Server } from "miragejs";
import { Model } from "miragejs";

// Import data
import { notesData } from "@data/note-data";

// Import routes
import noteRoutes from "./routes/note.route";

// Import types
import type { TNote } from "types/note-type";

export const mirageModel = {
  note: Model.extend<Partial<TNote>>({}),
};

declare global {
  interface Window {
    server?: Server;
  }
}

export const createMockServer = () => {
  if (window.server) {
    window.server.shutdown();
  }

  const server = createServer({
    timing: 800,
    models: mirageModel,
    seeds(server) {
      server.db.loadData({
        notes: notesData,
      });
    },
    namespace: "/",
    routes() {
      noteRoutes(this);
    },
  });

  window.server = server;

  // FIX For Axios Not Resolving with Mirage -->
  const NativeXMLHttpRequest = window.XMLHttpRequest;

  // @ts-expect-error Ignore
  window.XMLHttpRequest = function XMLHttpRequest(...args) {
    // @ts-expect-error Ignore
    const request = new NativeXMLHttpRequest(args);
    // @ts-expect-error Ignore
    delete request.onloadend;
    return request;
  };
  // <-- FIX`;

  return server;
};
