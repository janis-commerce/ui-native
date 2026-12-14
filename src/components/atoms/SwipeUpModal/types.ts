import {ReactNode} from 'react';
import {BottomSheetModalProps} from '@gorhom/bottom-sheet';

export interface SwipeUpModalProps extends Omit<BottomSheetModalProps, 'children' | 'onDismiss'> {
	children: ReactNode;
	isOpen: boolean;
	onClose?: () => void;
	showBackdrop?: boolean;
	isDismissible?: boolean;
}
