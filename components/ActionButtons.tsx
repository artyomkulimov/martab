import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

interface ActionButtonsProps {
	onDiscard: () => void;
	onContinue: () => void;
	discardText?: string;
	continueText?: string;
}

export function ActionButtons({
	onDiscard,
	onContinue,
	discardText = "Discard",
	continueText = "Continue",
}: ActionButtonsProps) {
	return (
		<View style={styles.container}>
			<TouchableOpacity
				onPress={onDiscard}
				style={styles.discardButton}
			>
				<Text style={styles.buttonText}>
					{discardText}
				</Text>
			</TouchableOpacity>

			<TouchableOpacity
				onPress={onContinue}
				style={styles.continueButton}
			>
				<Text style={styles.buttonText}>
					{continueText}
				</Text>
			</TouchableOpacity>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		gap: 16,
		marginBottom: 24,
	},
	discardButton: {
		flex: 1,
		backgroundColor: '#EF4444',
		borderRadius: 12,
		paddingVertical: 16,
	},
	continueButton: {
		flex: 1,
		backgroundColor: '#16A34A',
		borderRadius: 12,
		paddingVertical: 16,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 3,
	},
	buttonText: {
		color: 'white',
		fontWeight: 'bold',
		textAlign: 'center',
		fontSize: 16,
	},
});