import { signin, signup } from "@/features/auth/api/auth.api";
import { router } from "expo-router";
import { create } from "zustand";
import { User } from "~/features/auth/types/user";
type AuthState = {
	user: User | null;
	loading: boolean;
	error: string | null;
	signup: (email: string, password: string) => Promise<void>;
	signin: (email: string, password: string) => Promise<void>;
	signout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
	user: null,
	loading: false,
	error: null,

	signup: async (email, password) => {
		set({ loading: true, error: null });
		try {
			const newUser = await signup(email, password);
			set({ user: newUser, loading: false });
		} catch (err: any) {
			set({ error: err.message, loading: false });
		}
	},
	signin: async (email, password) => {
		set({ loading: true, error: null });
		try {
			console.log(
				"Attempting to sign in with email:",
				email,
				"and password:",
				password,
			);
			const signinUser = await signin(email, password);
			set({ user: signinUser, loading: false });

			if (signinUser) {
				router.replace("/todo");
			}
		} catch (error: any) {
			set({ error: error.message, loading: false });
			console.log(error);
		}
	},
	signout: async () => {
		set({ user: null });
		router.replace("/signin");
	},
}));
