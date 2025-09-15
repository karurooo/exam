import PrimaryModal from "@/components/Modal";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useTodoStore } from "~/features/todo/store/todo.store";
import { Button, Container, TextField } from "../components";

export default function CreateTodo() {
	const [isCritical, setIsCritical] = useState(false);
	const [isAssignee, setIsAssignee] = useState(false);
	const { create } = useTodoStore();

	const [title, setTitle] = useState("");
	const [assignee, setAssignee] = useState("");

	const handleCreate = async () => {};
	return (
		<Container scrollable={true}>
			<View className="p-4 ">
				<TextField
					label="Todo name"
					placeholder="TODO NAME"
					onChangeText={setTitle}
					value={title}
				/>
				<View className="gap-2 my-1">
					<TouchableOpacity
						className=" border p-2 rounded-lg "
						onPress={() => {
							setIsCritical(true);
						}}
					>
						<Text className="text-center">CRITICAL</Text>
					</TouchableOpacity>
					<TouchableOpacity
						className="border p-2 rounded-lg "
						onPress={() => {
							setIsAssignee(true);
						}}
					>
						<Text className="text-center">ASSIGNEE</Text>
					</TouchableOpacity>
					<Button className="w-full" title="CREATE" />
				</View>
				<PrimaryModal
					visible={isCritical}
					onClose={() => {
						setIsCritical(false);
					}}
				>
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

				<PrimaryModal
					visible={isAssignee}
					onClose={() => {
						setIsAssignee(false);
					}}
				>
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
			</View>
		</Container>
	);
}
