import { BASE_URL } from "~/api.config";
import { User } from "~/features/auth/types/user";

export const signup = async (
	email: string,
	password: string,
): Promise<User> => {
	try {
		const response = await fetch(`${BASE_URL}/users`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ email, password }),
		});
		if (!response.ok) {
			throw new Error("Failed to sign up");
		}
		const user = await response.json();
		console.log("Registered: ", user);
		return user;
	} catch (error) {
		console.error("Error during signup:", error);
		throw error;
	}
};

export const signin = async (
	email: string,
	password: string,
): Promise<User> => {
	try {
		console.log("Signing in with email:", email, "and password:", password);

		const response = await fetch(
			`${BASE_URL}/users?email=${email}&password=${password}`,
		);

		if (!response.ok) {
			console.log("Failed to sign in");
			throw new Error("Failed to sign in");
		}
		const users = await response.json();
		if (users.length === 0) {
			console.log("Invalid email or password");
			throw new Error("Invalid email or password");
		}
		return users[0];
	} catch (error) {
		console.error("Error during signin:", error);
		throw error;
	}
};

//
