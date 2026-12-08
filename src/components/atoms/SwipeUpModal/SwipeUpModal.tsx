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

const SwipeUpModal = ({
	children,
	isOpen,
	onClose,
	showBackdrop = true,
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
	// A screen without onClose keeps isOpen true after a gesture close, so back must stop being
	// consumed once the sheet is actually gone.
	const isPresentedRef = useRef(false);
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

	useEffect(() => {
		if (isOpen) {
			modalRef.current?.present();
			isPresentedRef.current = true;
		} else {
			modalRef.current?.dismiss();
		}
	}, [isOpen]);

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
			modalRef.current?.dismiss();
			return true;
		});
		return () => subscription.remove();
	}, [isOpen]);

	// bottom-sheet 4.x ignores dismiss() while the opening animation runs, so a close the screen
	// asked for in that window is applied once the sheet settles.
	const handleChange = useCallback(
		(index: number) => {
			if (index >= 0 && !isOpenRef.current) {
				modalRef.current?.dismiss();
			}
			onChange?.(index);
		},
		[onChange]
	);

	const handleDismiss = useCallback(() => {
		isPresentedRef.current = false;
		if (isOpenRef.current && isMountedRef.current) {
			onClose?.();
		}
	}, [onClose]);

	const fitContentProps = {
		// bottom-sheet 4.x types its own derived snap points against reanimated 2, and the
		// reanimated 3 DerivedValue type does not match them although it works at runtime.
		snapPoints: animatedSnapPoints as BottomSheetModalProps['snapPoints'],
		handleHeight: animatedHandleHeight,
		contentHeight: animatedContentHeight,
	};
	const sizingProps = snapPoints ? {snapPoints} : fitContentProps;

	return (
		<BottomSheetModal
			backdropComponent={showBackdrop ? renderBackdrop : undefined}
			{...sizingProps}
			{...props}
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
