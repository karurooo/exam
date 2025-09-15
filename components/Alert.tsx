import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { Text } from "react-native";
import Animated, { SlideInRight, SlideOutLeft } from "react-native-reanimated";

export type AlertType = "success" | "error" | "info" | "warning";

interface AlertProps {
	type: AlertType;
	message: string;
	showIcon?: boolean;
	className?: string;
}

const alertStyles = {
	success: {
		container: "bg-green-100 border-green-500",
		text: "text-green-800",
		icon: "check-circle",
		iconColor: "#22C55E",
	},
	error: {
		container: "bg-red-100 border-red-500",
		text: "text-red-800",
		icon: "error",
		iconColor: "#EF4444",
	},
	warning: {
		container: "bg-yellow-100 border-yellow-500",
		text: "text-yellow-800",
		icon: "warning",
		iconColor: "#F59E0B",
	},
	info: {
		container: "bg-blue-100 border-blue-500",
		text: "text-blue-800",
		icon: "info",
		iconColor: "#3B82F6",
	},
};

export const Alert: React.FC<AlertProps> = ({
	type,
	message,
	showIcon = true,
	className = "",
}) => {
	const styles = alertStyles[type];

	return (
		<Animated.View
			entering={SlideInRight.duration(300).springify()}
			exiting={SlideOutLeft.duration(300).springify()}
			className={`mx-4 w-full flex-1 flex-row items-center rounded-lg border p-4 shadow-lg ${styles.container} ${className}`}
		>
			{showIcon && (
				<MaterialIcons
					name={styles.icon as any}
					size={24}
					color={styles.iconColor}
					style={{ marginRight: 8 }}
				/>
			)}
			<Text className={`flex-1 font-poppins-regular text-sm ${styles.text}`}>
				{message}
			</Text>
		</Animated.View>
	);
};
