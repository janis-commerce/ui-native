import type {SwipeableMethods} from 'react-native-gesture-handler/ReanimatedSwipeable';
import type {SwipeableAction} from 'molecules/SwipeableActions/types';

// Shared by every SwipeableActions in the app, so opening a row can close the one left open,
// without screens having to wrap their lists in a provider.
let openRow: SwipeableMethods | null = null;

export const setOpenRow = (row: SwipeableMethods | null) => {
	if (!row) {
		return;
	}
	if (openRow && openRow !== row) {
		openRow.close();
	}
	openRow = row;
};

export const clearOpenRow = (row: SwipeableMethods | null) => {
	if (row && openRow === row) {
		openRow = null;
	}
};

const isObject = (value: unknown): value is SwipeableAction => !!value && typeof value === 'object';

// Apps are plain JS, so the contract can't be trusted to arrive complete.
const getMissingFields = (action: SwipeableAction) => {
	const missing: string[] = [];
	if (typeof action.onPress !== 'function') {
		missing.push('onPress');
	}
	if (!action.title || typeof action.title !== 'string') {
		missing.push('title');
	}
	if (!action.icon || typeof action.icon !== 'string') {
		missing.push('icon');
	}
	return missing;
};

// Falsy entries come from conditionals like `[canDelete && remove]` and are dropped silently;
// an incomplete object is a consumer bug, so in development it says which action and what it lacks.
export const getValidActions = (actions?: SwipeableAction[]) => {
	if (!Array.isArray(actions)) {
		return [];
	}
	return actions.filter((action) => {
		if (!isObject(action)) {
			return false;
		}
		const missing = getMissingFields(action);
		if (missing.length && __DEV__) {
			console.warn(
				`SwipeableActions: ignored action "${action.title ?? ''}": missing ${missing.join(', ')}`
			);
		}
		return !missing.length;
	});
};

export type ActionsSide = 'left' | 'right';

const SQUARED_CARD_SIDES = {
	left: {borderTopLeftRadius: 0, borderBottomLeftRadius: 0},
	right: {borderTopRightRadius: 0, borderBottomRightRadius: 0},
};

// The card side touching the open actions goes straight, so card and actions read as one piece.
export const getSquaredCardStyle = (openSide: ActionsSide | null) =>
	openSide ? SQUARED_CARD_SIDES[openSide] : null;

// A side closing only clears the open side if it was that one.
export const getNextOpenSide = (
	current: ActionsSide | null,
	side: ActionsSide,
	isOpen: boolean
): ActionsSide | null => {
	if (isOpen) {
		return side;
	}
	return current === side ? null : current;
};
