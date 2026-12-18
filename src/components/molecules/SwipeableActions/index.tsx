import React, {FC, useCallback, useEffect, useMemo, useRef} from 'react';
import {StyleSheet, View} from 'react-native';
import type {SharedValue} from 'react-native-reanimated';
import ReanimatedSwipeable, {
	SwipeableMethods,
} from 'react-native-gesture-handler/ReanimatedSwipeable';
import ActionsPanel from 'molecules/SwipeableActions/components/ActionsPanel';
import SwipeCard, {SwipeCardHandle} from 'molecules/SwipeableActions/components/SwipeCard';
import {
	ActionsSide,
	clearOpenRow,
	getValidActions,
	setOpenRow,
} from 'molecules/SwipeableActions/utils';
import type {SwipeableAction, SwipeableActionsProps} from 'molecules/SwipeableActions/types';

export type {SwipeableAction, SwipeableActionsProps} from 'molecules/SwipeableActions/types';

// Design's radius for list cards.
const DEFAULT_RADIUS = 16;

const SwipeableActions: FC<SwipeableActionsProps> = ({
	children,
	rightActions,
	leftActions,
	style,
	testID,
}) => {
	const rowRef = useRef<SwipeableMethods>(null);
	// React nulls rowRef before effect cleanups run on unmount, so the registered row is kept apart.
	const registeredRowRef = useRef<SwipeableMethods | null>(null);
	const cardRef = useRef<SwipeCardHandle>(null);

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

	const handleOpenChange = useCallback((side: ActionsSide, isOpen: boolean) => {
		cardRef.current?.onOpenChange(side, isOpen);
	}, []);

	const handleWillOpen = useCallback(() => {
		registeredRowRef.current = rowRef.current;
		setOpenRow(rowRef.current);
	}, []);

	const handleClose = useCallback(() => clearOpenRow(rowRef.current), []);

	// Shadow and clip can't share a view (iOS drops the shadow of a clipped view), so the style goes
	// on a wrapper and the swipeable only clips, with the same radius.
	const borderRadius = StyleSheet.flatten(style)?.borderRadius ?? DEFAULT_RADIUS;
	const containerStyle = useMemo(() => ({borderRadius}), [borderRadius]);

	// Without actions the row keeps its style, so it lines up with the rows that have them.
	const rowStyle = [{borderRadius: DEFAULT_RADIUS}, style];

	if (!hasActions) {
		return <View style={rowStyle}>{children}</View>;
	}

	const handlePress = (action: SwipeableAction) => {
		rowRef.current?.close();
		action.onPress();
	};

	// Returning undefined (not an empty panel) keeps a side without actions from being swiped.
	const getRenderActions = (side: ActionsSide, actions: SwipeableAction[]) => {
		if (!actions.length) {
			return undefined;
		}
		return (progress?: SharedValue<number>) => (
			<ActionsPanel
				side={side}
				actions={actions}
				progress={progress}
				onOpenChange={handleOpenChange}
				onPress={handlePress}
			/>
		);
	};

	return (
		<View style={rowStyle}>
			<ReanimatedSwipeable
				ref={rowRef}
				testID={testID}
				containerStyle={containerStyle}
				overshootLeft={false}
				overshootRight={false}
				renderRightActions={getRenderActions('right', validRightActions)}
				renderLeftActions={getRenderActions('left', validLeftActions)}
				onSwipeableWillOpen={handleWillOpen}
				onSwipeableClose={handleClose}>
				<SwipeCard ref={cardRef}>{children}</SwipeCard>
			</ReanimatedSwipeable>
		</View>
	);
};

export default SwipeableActions;
