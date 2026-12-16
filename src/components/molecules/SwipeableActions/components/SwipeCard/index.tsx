import React, {
	cloneElement,
	forwardRef,
	Fragment,
	isValidElement,
	ReactElement,
	ReactNode,
	useImperativeHandle,
	useState,
} from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import {ActionsSide, getNextOpenSide, getSquaredCardStyle} from 'molecules/SwipeableActions/utils';

type StyledElement = ReactElement<{style?: StyleProp<ViewStyle>}>;

export interface SwipeCardHandle {
	onOpenChange: (side: ActionsSide, isOpen: boolean) => void;
}

interface SwipeCardProps {
	children: ReactNode;
}

// The open side lives here and not in SwipeableActions: re-rendering the swipeable mid-gesture
// rebuilds its gestures and makes the row flicker between open and closed.
const SwipeCard = forwardRef<SwipeCardHandle, SwipeCardProps>(({children}, ref) => {
	const [openSide, setOpenSide] = useState<ActionsSide | null>(null);

	useImperativeHandle(
		ref,
		() => ({
			onOpenChange: (side, isOpen) =>
				setOpenSide((current) => getNextOpenSide(current, side, isOpen)),
		}),
		[]
	);

	// The card is the app's, so its side next to the open actions is squared through its own style.
	const squaredCardStyle = getSquaredCardStyle(openSide);
	// A Fragment takes no style, so there is no card to square.
	if (!squaredCardStyle || !isValidElement(children) || children.type === Fragment) {
		return <>{children}</>;
	}
	const card = children as StyledElement;
	return cloneElement(card, {style: [card.props.style, squaredCardStyle]});
});

export default SwipeCard;
