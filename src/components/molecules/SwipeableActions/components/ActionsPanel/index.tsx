import React, {FC} from 'react';
import {StyleSheet, View} from 'react-native';
import {runOnJS, SharedValue, useAnimatedReaction} from 'react-native-reanimated';
import ActionButton from 'molecules/SwipeableActions/components/ActionButton';
import type {ActionsSide} from 'molecules/SwipeableActions/utils';
import type {SwipeableAction} from 'molecules/SwipeableActions/types';

const styles = StyleSheet.create({
	actions: {
		flexDirection: 'row',
	},
});

interface ActionsPanelProps {
	side: ActionsSide;
	actions: SwipeableAction[];
	progress?: SharedValue<number>;
	onOpenChange: (side: ActionsSide, isOpen: boolean) => void;
	onPress: (action: SwipeableAction) => void;
}

const ActionsPanel: FC<ActionsPanelProps> = ({side, actions, progress, onOpenChange, onPress}) => {
	// Each side reports through its own progress, which (unlike the swipe direction callbacks)
	// means the same in every gesture-handler version of the peer range.
	useAnimatedReaction(
		() => (progress?.value ?? 0) > 0,
		(isOpen, wasOpen) => {
			if (isOpen !== wasOpen) {
				runOnJS(onOpenChange)(side, isOpen);
			}
		}
	);

	return (
		<View style={styles.actions}>
			{actions.map((action, index) => (
				<ActionButton
					key={action.key ?? action.id ?? String(index)}
					title={action.title}
					icon={action.icon}
					color={action.color}
					testID={action.testID}
					onPress={() => onPress(action)}
				/>
			))}
		</View>
	);
};

export default ActionsPanel;
