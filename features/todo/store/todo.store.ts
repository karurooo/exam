import { create } from "zustand";
import { createTask } from "../api/todo.api";
import { Tasks } from "../types/todo";

type TodoStore = {
	task: Tasks[];
	loading: boolean;
	error: null;
	create: (todo: Omit<Tasks, "id">) => Promise<void>;
};

export const useTodoStore = create<TodoStore>((set, get) => ({
	task: [],
	loading: false,
	error: null,

	create: async (task) => {
		set({ loading: true, error: null });
		try {
			const newTask = await createTask(task);
			set({ task: [...get().task, newTask], loading: false });
		} catch (error: any) {
			set({ error: error.message, loading: false });
		}
	},
}));
