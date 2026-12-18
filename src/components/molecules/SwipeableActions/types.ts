import {ReactNode} from 'react';
import {StyleProp, ViewStyle} from 'react-native';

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
	/**
	 * The card. While actions are open its side next to them is squared through `style`, so it has
	 * to be a single element that applies `style` to its root (MainCardList and BaseCardList do).
	 */
	children: ReactNode;
	/** Revealed when the row is swiped to the left. */
	rightActions?: SwipeableAction[];
	/** Revealed when the row is swiped to the right. */
	leftActions?: SwipeableAction[];
	/**
	 * Style of the row (radius, shadow, margins). The row clips the card and the actions with its
	 * borderRadius (16 by default), so the shadow goes here and not on the card. Android needs a
	 * backgroundColor for the shadow to show.
	 */
	style?: StyleProp<ViewStyle>;
	testID?: string;
}
