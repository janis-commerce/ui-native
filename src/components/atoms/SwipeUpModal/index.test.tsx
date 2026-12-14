import React, {ReactElement} from 'react';
import {act, create, ReactTestRenderer} from 'react-test-renderer';
import {BackHandler, Platform, Text} from 'react-native';
import {
	BottomSheetBackdrop,
	BottomSheetBackdropProps,
	BottomSheetModal,
	BottomSheetView,
} from '@gorhom/bottom-sheet';
import SwipeUpModal, {SwipeUpModalProvider, SwipeUpModalProps} from './index';

const {present, dismiss} = (
	BottomSheetModal as unknown as {methods: {present: jest.Mock; dismiss: jest.Mock}}
).methods;

const content = <Text>Contenido</Text>;

const renderModal = (props: Partial<SwipeUpModalProps> = {}) => {
	let renderer: ReactTestRenderer;
	act(() => {
		renderer = create(
			<SwipeUpModalProvider>
				<SwipeUpModal isOpen {...props}>
					{content}
				</SwipeUpModal>
			</SwipeUpModalProvider>
		);
	});
	return renderer!;
};

// The global mock renders BottomSheetView and BottomSheetModal as the same View, so the
// content wrapper is told apart by the onLayout that measures it.
const findContentWrappers = (renderer: ReactTestRenderer) =>
	renderer.root.findAll(
		(node) => node.type === BottomSheetView && node.props.onLayout !== undefined
	);

const getModalProps = (renderer: ReactTestRenderer) =>
	renderer.root.findByType(BottomSheetModal as unknown as React.ElementType).props;

describe('SwipeUpModal', () => {
	describe('without SwipeUpModalProvider', () => {
		beforeEach(() => {
			jest.spyOn(console, 'error').mockImplementation(() => {});
		});

		it('throws an error that names the provider', () => {
			expect(() =>
				act(() => {
					create(<SwipeUpModal isOpen>{content}</SwipeUpModal>);
				})
			).toThrow('SwipeUpModal must be used inside SwipeUpModalProvider');
		});
	});

	describe('isOpen', () => {
		it('presents the sheet when it mounts open', () => {
			renderModal();

			expect(present).toHaveBeenCalledTimes(1);
			expect(dismiss).not.toHaveBeenCalled();
		});

		it('dismisses the sheet when it changes to false', () => {
			const renderer = renderModal();

			act(() => {
				renderer.update(
					<SwipeUpModalProvider>
						<SwipeUpModal isOpen={false}>{content}</SwipeUpModal>
					</SwipeUpModalProvider>
				);
			});

			expect(dismiss).toHaveBeenCalledTimes(1);
		});
	});

	describe('onClose', () => {
		it('is called when the sheet is dismissed while the screen still has it open', () => {
			const onClose = jest.fn();
			const renderer = renderModal({onClose});

			act(() => getModalProps(renderer).onDismiss());

			expect(onClose).toHaveBeenCalledTimes(1);
		});

		it('is not called when the screen closed the sheet', () => {
			const onClose = jest.fn();
			const renderer = renderModal({onClose});

			act(() => {
				renderer.update(
					<SwipeUpModalProvider>
						<SwipeUpModal isOpen={false} onClose={onClose}>
							{content}
						</SwipeUpModal>
					</SwipeUpModalProvider>
				);
			});
			act(() => getModalProps(renderer).onDismiss());

			expect(onClose).not.toHaveBeenCalled();
		});

		it('is not called when the sheet finishes closing after the screen unmounted', () => {
			const onClose = jest.fn();
			const renderer = renderModal({onClose});
			const {onDismiss} = getModalProps(renderer);

			act(() => renderer.unmount());
			act(() => onDismiss());

			expect(onClose).not.toHaveBeenCalled();
		});

		describe('screen reopens the sheet before it finishes closing', () => {
			const setOpen = (renderer: ReactTestRenderer, isOpen: boolean, onClose: jest.Mock) =>
				act(() => {
					renderer.update(
						<SwipeUpModalProvider>
							<SwipeUpModal isOpen={isOpen} onClose={onClose}>
								{content}
							</SwipeUpModal>
						</SwipeUpModalProvider>
					);
				});

			it('presents it again instead of calling onClose', () => {
				const onClose = jest.fn();
				const renderer = renderModal({onClose});
				setOpen(renderer, false, onClose);
				setOpen(renderer, true, onClose);
				present.mockClear();

				act(() => getModalProps(renderer).onDismiss());

				expect(present).toHaveBeenCalledTimes(1);
				expect(onClose).not.toHaveBeenCalled();
			});

			it('calls onClose on a later user close when the dismiss was ignored while opening', () => {
				const onClose = jest.fn();
				const renderer = renderModal({onClose});
				setOpen(renderer, false, onClose);
				setOpen(renderer, true, onClose);
				act(() => getModalProps(renderer).onChange(0));
				present.mockClear();

				act(() => getModalProps(renderer).onDismiss());

				expect(onClose).toHaveBeenCalledTimes(1);
				expect(present).not.toHaveBeenCalled();
			});

			it('calls onClose on a user close after a screen close that already finished', () => {
				const onClose = jest.fn();
				const renderer = renderModal({onClose});
				setOpen(renderer, false, onClose);
				act(() => getModalProps(renderer).onDismiss());
				setOpen(renderer, true, onClose);
				present.mockClear();

				act(() => getModalProps(renderer).onDismiss());

				expect(onClose).toHaveBeenCalledTimes(1);
				expect(present).not.toHaveBeenCalled();
			});

			it('calls onClose on a user close after the screen closed a sheet that was not on screen', () => {
				const onClose = jest.fn();
				const renderer = renderModal({isOpen: false, onClose});
				setOpen(renderer, true, onClose);
				present.mockClear();

				act(() => getModalProps(renderer).onDismiss());

				expect(onClose).toHaveBeenCalledTimes(1);
				expect(present).not.toHaveBeenCalled();
			});
		});

		it('does not fail when the sheet is dismissed without onClose', () => {
			const renderer = renderModal();

			expect(() => act(() => getModalProps(renderer).onDismiss())).not.toThrow();
		});
	});

	describe('showBackdrop', () => {
		it('renders a backdrop that closes the sheet on press by default', () => {
			const renderer = renderModal();
			const backdrop = getModalProps(renderer).backdropComponent(
				{} as BottomSheetBackdropProps
			) as ReactElement;

			expect(backdrop.type).toBe(BottomSheetBackdrop);
			expect(backdrop.props).toMatchObject({
				appearsOnIndex: 0,
				disappearsOnIndex: -1,
				pressBehavior: 'close',
			});
		});

		it('renders no backdrop when it is false', () => {
			const renderer = renderModal({showBackdrop: false});

			expect(getModalProps(renderer).backdropComponent).toBeUndefined();
		});

		it('uses the backdropComponent the app passes', () => {
			const backdropComponent = jest.fn();
			const renderer = renderModal({backdropComponent});

			expect(getModalProps(renderer).backdropComponent).toBe(backdropComponent);
		});
	});

	describe('close requested while opening', () => {
		const closeWhileOpening = (onChange?: jest.Mock) => {
			const renderer = renderModal({onChange});
			act(() => {
				renderer.update(
					<SwipeUpModalProvider>
						<SwipeUpModal isOpen={false} onChange={onChange}>
							{content}
						</SwipeUpModal>
					</SwipeUpModalProvider>
				);
			});
			dismiss.mockClear();
			return renderer;
		};

		it('dismisses the sheet once it settles open if the screen already closed it', () => {
			const renderer = closeWhileOpening();

			act(() => getModalProps(renderer).onChange(0));

			expect(dismiss).toHaveBeenCalledTimes(1);
		});

		it('does not dismiss when the sheet settles closed', () => {
			const renderer = closeWhileOpening();

			act(() => getModalProps(renderer).onChange(-1));

			expect(dismiss).not.toHaveBeenCalled();
		});

		it('does not dismiss when the screen still has it open', () => {
			const renderer = renderModal();

			act(() => getModalProps(renderer).onChange(0));

			expect(dismiss).not.toHaveBeenCalled();
		});

		it('still calls the onChange the app passes', () => {
			const onChange = jest.fn();
			const renderer = closeWhileOpening(onChange);

			act(() => getModalProps(renderer).onChange(0));

			expect(onChange).toHaveBeenCalledWith(0);
		});
	});

	describe('Android back button', () => {
		const remove = jest.fn();
		let addEventListener: jest.SpyInstance;
		const pressBack = () => {
			const listener = addEventListener.mock.calls.at(-1)[1];
			let consumed: boolean | null | undefined;
			act(() => {
				consumed = listener();
			});
			return consumed;
		};

		beforeEach(() => {
			Platform.OS = 'android';
			addEventListener = jest
				.spyOn(BackHandler, 'addEventListener')
				.mockReturnValue({remove} as unknown as ReturnType<typeof BackHandler.addEventListener>);
		});

		it('dismisses the open sheet and consumes the press', () => {
			renderModal();

			expect(pressBack()).toBe(true);
			expect(dismiss).toHaveBeenCalledTimes(1);
		});

		afterEach(() => {
			Platform.OS = 'ios';
		});

		it('consumes the press without closing the sheet when isDismissible is false', () => {
			renderModal({isDismissible: false});

			expect(pressBack()).toBe(true);
			expect(dismiss).not.toHaveBeenCalled();
		});

		describe('isDismissible changes while the sheet is open', () => {
			const setDismissible = (renderer: ReactTestRenderer, isDismissible: boolean) =>
				act(() => {
					renderer.update(
						<SwipeUpModalProvider>
							<SwipeUpModal isOpen isDismissible={isDismissible}>
								{content}
							</SwipeUpModal>
						</SwipeUpModalProvider>
					);
				});

			it('closes on back and on pan down once it changes to true', () => {
				const renderer = renderModal({isDismissible: false});
				setDismissible(renderer, true);

				expect(pressBack()).toBe(true);
				expect(dismiss).toHaveBeenCalledTimes(1);
				expect(getModalProps(renderer).enablePanDownToClose).toBeUndefined();
			});

			it('stays open on back and on pan down once it changes to false', () => {
				const renderer = renderModal();
				setDismissible(renderer, false);

				expect(pressBack()).toBe(true);
				expect(dismiss).not.toHaveBeenCalled();
				expect(getModalProps(renderer).enablePanDownToClose).toBe(false);
			});

			it('keeps the back listener registered only once', () => {
				const renderer = renderModal({isDismissible: false});
				setDismissible(renderer, true);

				expect(addEventListener).toHaveBeenCalledTimes(1);
				expect(remove).not.toHaveBeenCalled();
			});
		});

		it('is not listened to outside Android', () => {
			Platform.OS = 'web';
			renderModal();

			expect(addEventListener).not.toHaveBeenCalled();
		});

		it('is not listened to while the sheet is closed', () => {
			renderModal({isOpen: false});

			expect(addEventListener).not.toHaveBeenCalled();
		});

		it('stops listening when the screen closes the sheet', () => {
			const renderer = renderModal();

			act(() => {
				renderer.update(
					<SwipeUpModalProvider>
						<SwipeUpModal isOpen={false}>{content}</SwipeUpModal>
					</SwipeUpModalProvider>
				);
			});

			expect(remove).toHaveBeenCalledTimes(1);
		});

		it('calls onClose when pressed while the screen closes and reopens the sheet', () => {
			const onClose = jest.fn();
			const renderer = renderModal({onClose});
			const setOpen = (isOpen: boolean) =>
				act(() => {
					renderer.update(
						<SwipeUpModalProvider>
							<SwipeUpModal isOpen={isOpen} onClose={onClose}>
								{content}
							</SwipeUpModal>
						</SwipeUpModalProvider>
					);
				});
			setOpen(false);
			setOpen(true);
			present.mockClear();

			pressBack();
			act(() => getModalProps(renderer).onDismiss());

			expect(onClose).toHaveBeenCalledTimes(1);
			expect(present).not.toHaveBeenCalled();
		});

		it('lets the press through once the sheet is gone but the screen kept it open', () => {
			const renderer = renderModal();
			act(() => getModalProps(renderer).onDismiss());

			expect(pressBack()).toBe(false);
			expect(dismiss).not.toHaveBeenCalled();
		});
	});

	describe('isDismissible', () => {
		const renderBackdrop = (renderer: ReactTestRenderer) =>
			getModalProps(renderer).backdropComponent({} as BottomSheetBackdropProps) as ReactElement<{
				pressBehavior: string;
			}>;

		it('keeps the library pan-down close and the closing backdrop by default', () => {
			const renderer = renderModal();

			expect(getModalProps(renderer).enablePanDownToClose).toBeUndefined();
			expect(renderBackdrop(renderer).props.pressBehavior).toBe('close');
		});

		it('disables the pan-down close when it is false, even if the app enables it', () => {
			const renderer = renderModal({isDismissible: false, enablePanDownToClose: true});

			expect(getModalProps(renderer).enablePanDownToClose).toBe(false);
		});

		it('renders a backdrop that does not close the sheet on press when it is false', () => {
			const renderer = renderModal({isDismissible: false});
			const backdrop = renderBackdrop(renderer);

			expect(backdrop.type).toBe(BottomSheetBackdrop);
			expect(backdrop.props).toMatchObject({
				appearsOnIndex: 0,
				disappearsOnIndex: -1,
				pressBehavior: 'none',
				accessible: false,
			});
		});

		it('renders no backdrop when it is false and showBackdrop is false', () => {
			const renderer = renderModal({isDismissible: false, showBackdrop: false});

			expect(getModalProps(renderer).backdropComponent).toBeUndefined();
		});

		it('lets the screen close the sheet when it is false', () => {
			const onClose = jest.fn();
			const renderer = renderModal({isDismissible: false, onClose});

			act(() => {
				renderer.update(
					<SwipeUpModalProvider>
						<SwipeUpModal isOpen={false} isDismissible={false} onClose={onClose}>
							{content}
						</SwipeUpModal>
					</SwipeUpModalProvider>
				);
			});
			act(() => getModalProps(renderer).onDismiss());

			expect(dismiss).toHaveBeenCalledTimes(1);
			expect(onClose).not.toHaveBeenCalled();
		});
	});

	it('passes any other prop to BottomSheetModal', () => {
		const renderer = renderModal({stackBehavior: 'push', enablePanDownToClose: false});

		expect(getModalProps(renderer)).toMatchObject({
			stackBehavior: 'push',
			enablePanDownToClose: false,
		});
	});

	describe('sizing', () => {
		it('fits the content height when no snapPoints are passed', () => {
			const renderer = renderModal();
			const props = getModalProps(renderer);

			expect(props.handleHeight).toBeDefined();
			expect(props.contentHeight).toBeDefined();
			expect(findContentWrappers(renderer)).toHaveLength(1);
		});

		it('uses the snapPoints passed and renders the children as they are', () => {
			const renderer = renderModal({snapPoints: ['50%']});
			const props = getModalProps(renderer);

			expect(props.snapPoints).toStrictEqual(['50%']);
			expect(props.handleHeight).toBeUndefined();
			expect(findContentWrappers(renderer)).toHaveLength(0);
		});
	});
});
