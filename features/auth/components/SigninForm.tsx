import { useAuthStore } from "@/features/auth/store/auth.store";
import { router } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { Button, PressableText, TextField } from "~/components";

export const SigninForm = () => {
	const { signin, loading, error, user } = useAuthStore();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const handleSignin = async () => {
		if (!email || !password) {
			alert("Please fill all the fields");
			console.log("Please fill all the fields");
			return;
		}
		console.log("email: ", email, " password: ", password);
		await signin(email, password);
	};
	return (
		<View className=" m-2 p-4 bg-[##F5F5F5]">
			<View className="p-2">
				<Text className="text-2xl font-bold">Signin Form</Text>
				<Text className="text-lg">Fillup the form</Text>
			</View>
			<View className="p-2 ">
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
					<Button className="w-full" title="Sign In" onPress={handleSignin} />
				)}
				<PressableText onPress={() => router.push("/signup")}>
					Dont have an account? Sign Up
				</PressableText>
				{error && <Text style={{ color: "red", marginTop: 8 }}>{error}</Text>}
			</View>
		</View>
	);
};
