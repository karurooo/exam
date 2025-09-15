import PrimaryModal from "@/components/Modal";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Button, Container } from "../components";

export default function TodoPage() {
	const [isOpen, setIsOpen] = useState(false);
	const [isCritical, setIsCritical] = useState(false);
	const [isAssignee, setIsAssignee] = useState(false);

	const [title, setTitle] = useState("");
	const [critical, setCritical] = useState("");
	const [assignee, setAssignee] = useState("");

	const handleCreate = () => {
		router.push("/createTodo");
	};

	const closeCritical = () => {
		setIsCritical(false);
		console.log("modal closed");
	};

	const openCritical = () => {
		setIsCritical(true);
	};
	const assigneeModal = () => {
		setIsAssignee(false);
	};
	return (
		<Container scrollable={true}>
			<TouchableOpacity
				className="bg-[##48ACEA] w-40 p-2 rounded-xl flex-row items-center"
				onPress={handleCreate}
			>
				<MaterialIcons name="add" size={24} color="white" />
				<Text className="text-white">CREATE TODO</Text>
			</TouchableOpacity>

			<PrimaryModal visible={isCritical} onClose={closeCritical}>
				<View className="bg-[#f5f5f5] py-4 justify-center items-center rounded-lg gap-2">
					<TouchableOpacity
						className="rounded-full h-7 w-7 right-2   top-2 absolute"
						onPress={() => {
							setIsCritical(false);
						}}
					>
						<Text className="text-center">X</Text>
					</TouchableOpacity>
					<Button title="CRITICAL" />
					<Button title="IMMEDIATE" />
					<Button title="EASY" />
				</View>
			</PrimaryModal>

			<PrimaryModal visible={isAssignee} onClose={assigneeModal}>
				<View className="bg-[#f5f5f5] py-4 justify-center items-center rounded-lg gap-2">
					<TouchableOpacity
						className="rounded-full h-7 w-7 right-2   top-2 absolute"
						onPress={() => {
							setIsAssignee(false);
						}}
					>
						<Text className="text-center">X</Text>
					</TouchableOpacity>
					<Button title="JOE RODRIGO" />
					<Button title="JOHN DOE" />
					<Button title="JHONNY DOEY" />
				</View>
			</PrimaryModal>
		</Container>
	);
}
