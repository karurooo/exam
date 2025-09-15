import { useAuthStore } from "@/features/auth/store/auth.store";
import { router } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { Button, PressableText, TextField } from "~/components";

export const SignupForm = () => {
	const { signup, loading, error, user } = useAuthStore();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const handleSignup = async () => {
		if (!email || !password) {
			alert("Please fill all the fields");
			console.log("Please fill all the fields");
			return;
		}
		await signup(email, password);
	};
	return (
		<View className="flex-1 p-4 bg-[##F5F5F5]">
			<View className="p-2">
				<Text className="text-2xl font-bold">Signup Form</Text>
				<Text className="text-lg">Fillup the form</Text>
			</View>
			<View className="px-2 ">
				<TextField
					label="Email"
					placeholder="Enter your email"
					value={email}
					onChangeText={setEmail}
				/>
				<TextField
					label="Password"
					placeholder="Enter your password"
					secureTextEntry
					isPassword
					value={password}
					onChangeText={setPassword}
				/>
				{loading ? (
					<ActivityIndicator size="large" color="#0000ff" />
				) : (
					<Button className="w-full" title="Sign Up" onPress={handleSignup} />
				)}
				<PressableText onPress={() => router.push("/signin")}>
					Already have an account? Sign In
				</PressableText>
				{error && <Text style={{ color: "red", marginTop: 8 }}>{error}</Text>}
			</View>
		</View>
	);
};
