import { http } from "./http";

export const todosApi = {
  async list({ userId, page = 1, limit = 10 }) {
    const res = await http.get("/todos", {
      params: { userId, _page: page, _limit: limit, _sort: "id", _order: "asc" },
    });
    // X-Total-Count is available, but we’ll keep it simple
    return res.data;
  },

  async create({ userId, title }) {
    const res = await http.post("/todos", { userId, title, completed: false });
    return res.data;
  },

  async toggle({ id, completed }) {
    const res = await http.patch(`/todos/${id}`, { completed });
    return res.data;
  },

  async remove(id) {
    await http.delete(`/todos/${id}`);
    return true;
  },
};
