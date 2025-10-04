export const URL = "";

export const APIS = {
  TAG: {
    FETCH: {
      route: "/tags",
    },
  },
  NOTE: {
    FETCH: {
      route: "/posts",
    },
    GET: {
      route: "/posts/:id",
    },
    DELETE: {
      route: "/posts/:id",
    },
    UPDATE: {
      route: "/posts/:id",
    },
    CREATE: {
      route: "/posts",
    },
  },
};
