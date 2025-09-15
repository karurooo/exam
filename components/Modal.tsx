import { Modal, View } from "react-native";

export const PrimaryModal = ({
	visible,
	onClose,
	children,
}: {
	visible: boolean;
	onClose: () => void;
	children: React.ReactNode;
}) => {
	return (
		<Modal
			visible={visible}
			transparent={true}
			animationType="slide"
			onRequestClose={onClose}
		>
			<View className="h-full justify-center bg-black/40 px-4">{children}</View>
		</Modal>
	);
};

export default PrimaryModal;
