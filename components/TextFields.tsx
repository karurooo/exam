import { MaterialIcons } from "@expo/vector-icons";
import React, { forwardRef } from "react";
import {
	Text,
	TextInput,
	TextInputProps,
	TouchableOpacity,
	View,
} from "react-native";

type TextFieldProps = {
	label?: string;
	isPassword?: boolean;
} & TextInputProps;

export const TextField = forwardRef<TextInput, TextFieldProps>(
	({ label, isPassword, ...textInputProps }, ref) => {
		const [showPassword, setShowPassword] = React.useState(false);
		return (
			<View className="my-1 gap-1">
				{label && <Text className="text-sm">{label}</Text>}
				<View className="">
					<TextInput
						ref={ref}
						{...textInputProps}
						placeholderTextColor={"#6b7280"}
						className=" h-12 w-full rounded-md border border-gray-500  text-black"
						secureTextEntry={isPassword && !showPassword}
						onChange={textInputProps.onChange}
					/>
					{isPassword && (
						<TouchableOpacity
							className="absolute right-3 top-2"
							onPress={() => setShowPassword(!showPassword)}
						>
							<MaterialIcons
								name={showPassword ? "visibility" : "visibility-off"}
								size={24}
							/>
						</TouchableOpacity>
					)}
				</View>
			</View>
		);
	},
);
