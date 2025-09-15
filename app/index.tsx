import { Button, Container } from "@/components";
import { router } from "expo-router";
import { View } from "react-native";

export default function RootPage() {
	return (
		<Container>
			<View className="flex-1 justify-center items-center">
				<View className=" bg-[##F5F5F5] rounded-2xl h-60 w-60 items-center justify-center ">
					<Button
						title="signup"
						onPress={() => {
							router.push("./signup.tsx");
						}}
					/>
					<Button
						title="signin"
						onPress={() => {
							router.push("./signup.tsx");
						}}
					/>
				</View>
			</View>
		</Container>
	);
}
