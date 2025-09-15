import { forwardRef } from "react";
import {
	Text,
	TouchableOpacity,
	TouchableOpacityProps,
	View,
} from "react-native";

type ButtonProps = {
	title: string;
	className?: string;
} & TouchableOpacityProps;

export const Button = forwardRef<View, ButtonProps>(
	({ title, ...touchableProps }, ref) => {
		return (
			<TouchableOpacity
				ref={ref}
				{...touchableProps}
				className={`${styles.button} ${touchableProps.className}`}
			>
				<Text className={styles.buttonText}>{title}</Text>
			</TouchableOpacity>
		);
	},
);

const styles = {
	button: "items-center bg-[#48ACEA] rounded-lg h-9 w-2/3 my-2 justify-center",
	buttonText: "text-white text-sm text-center",
};

export default Button;
