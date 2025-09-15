import { Href, Link } from "expo-router";
import React, { forwardRef, useState } from "react";
import { Pressable, PressableProps, Text, View } from "react-native";

type PressableTextProps = {
	children: React.ReactNode;
	href?: Href;
	textClassName?: string;
	onPress?: () => void;
	disabled?: boolean;
} & PressableProps;

export const PressableText = forwardRef<View, PressableTextProps>(
	(
		{ children, href, textClassName = "", onPress, disabled, ...props },
		ref,
	) => {
		const [isPressed, setIsPressed] = useState(false);
		const [isFocused, setIsFocused] = useState(false);

		const content = (
			<Pressable
				ref={ref}
				onPressIn={() => setIsPressed(true)}
				onPressOut={() => setIsPressed(false)}
				onFocus={() => setIsFocused(true)}
				onBlur={() => setIsFocused(false)}
				onPress={onPress}
				disabled={disabled}
				{...props}
			>
				<Text
					className={`text-center font-poppins-regular underline ${textClassName} ${
						disabled
							? "text-gray-800"
							: isPressed || isFocused
								? "text-orange-900"
								: "text-blue-600"
					}`}
				>
					{children}
				</Text>
			</Pressable>
		);

		return href ? (
			<Link href={href} asChild>
				{content}
			</Link>
		) : (
			content
		);
	},
);

export default PressableText;
