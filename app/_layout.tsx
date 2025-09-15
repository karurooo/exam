import "@/global.css";
import Feather from "@expo/vector-icons/Feather";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { TouchableOpacity, View } from "react-native";
import "react-native-reanimated";
export default function RootLayout() {
	return (
		<>
			<StatusBar style="light" />
			<Stack
				screenOptions={{
					headerShown: true,
					headerRight: () => (
						<View>
							<TouchableOpacity className="h-12 w-12 bg-[##D9D9D9] justify-center items-center rounded-full border">
								<Feather name="user" size={24} color="black" />
							</TouchableOpacity>
						</View>
					),
				}}
			>
				<Stack.Screen name="index" />
				<Stack.Screen name="signup" />
				<Stack.Screen name="signin" />
				<Stack.Screen name="todo" />
			</Stack>
		</>
	);
}
