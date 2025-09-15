import { BASE_URL } from "@/api.config";
import { Todo } from "../types/todo";

export const createTask = async (task: Omit<Todo, "id">): Promise<Todo> => {
	const response = await fetch(`${BASE_URL}/todo`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(task),
	});
	if (!response.ok) throw new Error("Failed to create task!");
	return response.json();
};

export const getTasks = async (userId: string): Promise<Todo[]> => {
	const response = await fetch(`${BASE_URL}/tasks?userId=${userId}`);
	if (!response.ok) throw new Error("Failed to fetch tasks");
	return response.json();
};
