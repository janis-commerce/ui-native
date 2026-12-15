import React, {FC, useEffect, useRef} from 'react';
import {StyleSheet, View} from 'react-native';
import ReanimatedSwipeable, {
	SwipeableMethods,
} from 'react-native-gesture-handler/ReanimatedSwipeable';
import ActionButton from './components/ActionButton';
import {clearOpenRow, getValidActions, setOpenRow} from './utils';
import type {SwipeableAction, SwipeableActionsProps} from './types';

export type {SwipeableAction, SwipeableActionsProps} from './types';

const styles = StyleSheet.create({
	actions: {
		flexDirection: 'row',
	},
});

const SwipeableActions: FC<SwipeableActionsProps> = ({
	children,
	rightActions,
	leftActions,
	testID,
}) => {
	const rowRef = useRef<SwipeableMethods>(null);
	// React nulls rowRef before effect cleanups run on unmount, so the registered row is kept apart.
	const registeredRowRef = useRef<SwipeableMethods | null>(null);

	const validRightActions = getValidActions(rightActions);
	const validLeftActions = getValidActions(leftActions);
	const hasActions = !!validRightActions.length || !!validLeftActions.length;

	// A row unmounted while open (e.g. FlatList scrolled it away) must not stay registered as the open one.
	useEffect(() => () => clearOpenRow(registeredRowRef.current), []);

	// Same when the action removes the row's own actions: the swipeable unmounts without firing onSwipeableClose.
	useEffect(() => {
		if (!hasActions) {
			clearOpenRow(registeredRowRef.current);
		}
	}, [hasActions]);

	const handleWillOpen = () => {
		registeredRowRef.current = rowRef.current;
		setOpenRow(rowRef.current);
	};

	if (!hasActions) {
		return <>{children}</>;
	}

	const handlePress = (action: SwipeableAction) => {
		rowRef.current?.close();
		action.onPress();
	};

	// Returning undefined (not an empty panel) keeps a side without actions from being swiped.
	const getRenderActions = (actions: SwipeableAction[]) => {
		if (!actions.length) {
			return undefined;
		}
		return () => (
			<View style={styles.actions}>
				{actions.map((action, index) => (
					<ActionButton
						key={action.key ?? action.id ?? String(index)}
						title={action.title}
						icon={action.icon}
						color={action.color}
						testID={action.testID}
						onPress={() => handlePress(action)}
					/>
				))}
			</View>
		);
	};

	return (
		<ReanimatedSwipeable
			ref={rowRef}
			testID={testID}
			overshootLeft={false}
			overshootRight={false}
			renderRightActions={getRenderActions(validRightActions)}
			renderLeftActions={getRenderActions(validLeftActions)}
			onSwipeableWillOpen={handleWillOpen}
			onSwipeableClose={() => clearOpenRow(rowRef.current)}>
			{children}
		</ReanimatedSwipeable>
	);
};

export default SwipeableActions;
