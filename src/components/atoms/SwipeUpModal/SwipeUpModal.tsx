import React, {useCallback, useEffect, useMemo, useRef} from 'react';
import {BackHandler, Platform} from 'react-native';
import {
	BottomSheetBackdrop,
	BottomSheetBackdropProps,
	BottomSheetModal,
	BottomSheetModalProps,
	BottomSheetView,
	useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {SwipeUpModalProps} from './types';
import useAssertProvider from './useAssertProvider';

const renderBackdrop = (props: BottomSheetBackdropProps) => (
	<BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} pressBehavior="close" />
);

// Hidden from screen readers: the library announces it as a button that closes the sheet.
const renderFixedBackdrop = (props: BottomSheetBackdropProps) => (
	<BottomSheetBackdrop
		{...props}
		appearsOnIndex={0}
		disappearsOnIndex={-1}
		pressBehavior="none"
		accessible={false}
	/>
);

const SwipeUpModal = ({
	children,
	isOpen,
	onClose,
	showBackdrop = true,
	isDismissible = true,
	snapPoints,
	onChange,
	...props
}: SwipeUpModalProps) => {
	useAssertProvider();

	const modalRef = useRef<BottomSheetModal>(null);
	// Read when the dismiss animation ends: if the screen still has it open, the close came from
	// a gesture, the backdrop or the back button, and the screen must hear about it to stay in sync.
	const isOpenRef = useRef(isOpen);
	isOpenRef.current = isOpen;
	// Read by the back listener so changing it does not register the listener again: the last one
	// registered answers back first, and would jump ahead of a sheet pushed on top or the screen.
	const isDismissibleRef = useRef(isDismissible);
	isDismissibleRef.current = isDismissible;
	// A screen without onClose keeps isOpen true after a gesture close, so back must stop being
	// consumed once the sheet is actually gone.
	const isPresentedRef = useRef(false);
	// bottom-sheet 4.x ignores present() while the dismiss animation runs, so a screen that reopens
	// the sheet in that window only finds out when it finishes closing, and must not see it as a
	// user close.
	const isClosingByScreenRef = useRef(false);
	// When the screen unmounts with the sheet open, bottom-sheet still animates it closed and fires
	// onDismiss afterwards; onClose must not run once the user is on another screen.
	const isMountedRef = useRef(true);
	useEffect(
		() => () => {
			isMountedRef.current = false;
		},
		[]
	);

	const contentHeightSnapPoints = useMemo(() => ['CONTENT_HEIGHT'], []);
	const {animatedSnapPoints, animatedHandleHeight, animatedContentHeight, handleContentLayout} =
		useBottomSheetDynamicSnapPoints(contentHeightSnapPoints);

	const present = useCallback(() => {
		modalRef.current?.present();
		isPresentedRef.current = true;
	}, []);

	const dismissFromScreen = useCallback(() => {
		// With nothing on screen dismiss() never ends in onDismiss, and the mark would survive
		// until the next user close and reopen the sheet.
		isClosingByScreenRef.current = isPresentedRef.current;
		modalRef.current?.dismiss();
	}, []);

	useEffect(() => {
		if (isOpen) {
			present();
		} else {
			dismissFromScreen();
		}
	}, [isOpen, present, dismissFromScreen]);

	// The sheet is drawn at the app root, so without this back would navigate the screen underneath
	// and leave the sheet open. Registered after the navigator's listener, it runs first. Web is left
	// out because react-native-web logs an error on every addEventListener call.
	useEffect(() => {
		if (!isOpen || Platform.OS !== 'android') {
			return;
		}
		const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
			if (!isPresentedRef.current) {
				return false;
			}
			// Consumed without closing, so a sheet the user must answer also keeps the screen below.
			if (!isDismissibleRef.current) {
				return true;
			}
			// A back pressed while the screen's close still runs is a user close, not a reopen.
			isClosingByScreenRef.current = false;
			modalRef.current?.dismiss();
			return true;
		});
		return () => subscription.remove();
	}, [isOpen]);

	// bottom-sheet 4.x ignores dismiss() while the opening animation runs, so a close the screen
	// asked for in that window is applied once the sheet settles.
	const handleChange = useCallback(
		(index: number) => {
			if (index >= 0) {
				// A dismiss() ignored while opening leaves the mark set even if the screen reopened it.
				isClosingByScreenRef.current = false;
				if (!isOpenRef.current) {
					dismissFromScreen();
				}
			}
			onChange?.(index);
		},
		[onChange, dismissFromScreen]
	);

	const handleDismiss = useCallback(() => {
		const wasClosedByScreen = isClosingByScreenRef.current;
		isClosingByScreenRef.current = false;
		isPresentedRef.current = false;
		if (!isOpenRef.current || !isMountedRef.current) {
			return;
		}
		if (wasClosedByScreen) {
			present();
			return;
		}
		onClose?.();
	}, [onClose, present]);

	const fitContentProps = {
		// bottom-sheet 4.x types its own derived snap points against reanimated 2, and the
		// reanimated 3 DerivedValue type does not match them although it works at runtime.
		snapPoints: animatedSnapPoints as BottomSheetModalProps['snapPoints'],
		handleHeight: animatedHandleHeight,
		contentHeight: animatedContentHeight,
	};
	const sizingProps = snapPoints ? {snapPoints} : fitContentProps;
	const dismissibleBackdrop = isDismissible ? renderBackdrop : renderFixedBackdrop;

	return (
		<BottomSheetModal
			backdropComponent={showBackdrop ? dismissibleBackdrop : undefined}
			{...sizingProps}
			{...props}
			// Set after the app props so a sheet that must not close can never be dragged away.
			{...(!isDismissible && {enablePanDownToClose: false})}
			ref={modalRef}
			onChange={handleChange}
			onDismiss={handleDismiss}>
			{snapPoints ? (
				children
			) : (
				<BottomSheetView onLayout={handleContentLayout}>{children}</BottomSheetView>
			)}
		</BottomSheetModal>
	);
};

export default SwipeUpModal;
