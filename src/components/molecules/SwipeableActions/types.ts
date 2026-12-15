import {ReactNode} from 'react';

export interface SwipeableAction {
	/** React key of the action. Takes precedence over `id`; without either, the action's index is used (same as FlatList). */
	key?: string;
	/** Used as React key when there is no `key`; without either, the action's index is used. */
	id?: string;
	title: string;
	/** Name of a ui-native Icon. */
	icon: string;
	/** Background of the action button. */
	color?: string;
	/** The row closes before this runs, so screens don't need a ref to close it. */
	onPress: () => void;
	testID?: string;
}

export interface SwipeableActionsProps {
	children: ReactNode;
	/** Revealed when the row is swiped to the left. */
	rightActions?: SwipeableAction[];
	/** Revealed when the row is swiped to the right. */
	leftActions?: SwipeableAction[];
	testID?: string;
}
