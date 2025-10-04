// Import libraries
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Import libraries
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import "./App.css";
import store, { persistor } from "@store/store";
const queryClient = new QueryClient();

import { createMockServer } from "@servers/server.ts";

// Import utility
import { isDevEnvironment } from "@utility/env-utility";

// Import constants
import { ROUTES } from "@constants/route";

// Import pages
import Home from "@pages/Home";
import Note from "@pages/Note";
import NewNote from "@pages/NewNote";

// Import context
import Message from "@components/Message/Message";
import { MessageProvider } from "@contexts/MessageProvider";
import { MarkdownProvider } from "@contexts/MarkdownProvider";

if (isDevEnvironment()) {
  createMockServer();
}

function App() {
  return (
    <div className="font-poppins">
      <MessageProvider>
        <MarkdownProvider>
          <QueryClientProvider client={queryClient}>
            <Provider store={store}>
              <PersistGate loading={null} persistor={persistor}>
                <Message />
                <Router>
                  <Routes>
                    <Route path={ROUTES.HOME} element={<Home />}>
                      <Route path={ROUTES.NEW_NOTE} element={<NewNote />} />
                      <Route path={ROUTES.NOTE} element={<Note />} />
                    </Route>
                    <Route path="*" element={<Navigate to={ROUTES.HOME} />} />
                  </Routes>
                </Router>
              </PersistGate>
            </Provider>
          </QueryClientProvider>
        </MarkdownProvider>
      </MessageProvider>
    </div>
  );
}

export default App;
