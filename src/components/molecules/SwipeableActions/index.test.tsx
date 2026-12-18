import React from 'react';
import {Text, View} from 'react-native';
import {act, create, ReactTestRenderer} from 'react-test-renderer';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Icon from 'atoms/Icon';
import Typography from 'atoms/Typography';
import BaseButton from 'atoms/BaseButton';
import {base, primary} from 'theme/palette';
import SwipeableActions, {SwipeableAction, SwipeableActionsProps} from './index';

const render = (props: Omit<SwipeableActionsProps, 'children'>) => {
	let tree: ReactTestRenderer;
	act(() => {
		tree = create(
			<SwipeableActions {...props}>
				<Text>Fila</Text>
			</SwipeableActions>
		);
	});
	return tree!;
};

const getSwipeable = (tree: ReactTestRenderer) => tree.root.findByType(ReanimatedSwipeable);
const getButtons = (tree: ReactTestRenderer) => tree.root.findAllByType(BaseButton);
// The mock exposes the ref methods; they are the same object the component holds.
const getRow = (tree: ReactTestRenderer) =>
	getSwipeable(tree).findAllByType(View)[0].props.swipeableMethods;

describe('SwipeableActions', () => {
	const remove: SwipeableAction = {
		key: 'remove',
		title: 'Eliminar',
		icon: 'trash',
		color: '#FF4343',
		onPress: jest.fn(),
		testID: 'remove-action',
	};
	const edit: SwipeableAction = {id: 'edit', title: 'Editar', icon: 'edit', onPress: jest.fn()};

	beforeEach(() => jest.clearAllMocks());

	it('renders the children without swipe, keeping the row style, when there are no valid actions', () => {
		// The ignored-action warning is covered in utils; here it would only add noise.
		const consoleWarn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		const invalid = {title: 'Eliminar', icon: 'trash'} as unknown as SwipeableAction;
		const rowStyle = {marginBottom: 8};
		const tree = render({rightActions: [invalid], leftActions: [], style: rowStyle});
		consoleWarn.mockRestore();

		expect(tree.root.findAllByType(ReanimatedSwipeable)).toHaveLength(0);
		expect(tree.root.findByType(Text).props.children).toBe('Fila');
		expect(tree.root.findAllByType(View)[0].props.style).toEqual([{borderRadius: 16}, rowStyle]);
	});

	it('renders the children inside the swipeable with overshoot disabled', () => {
		const tree = render({rightActions: [remove], testID: 'row'});
		const swipeable = getSwipeable(tree);

		expect(swipeable.props.testID).toBe('row');
		expect(swipeable.props.overshootLeft).toBe(false);
		expect(swipeable.props.overshootRight).toBe(false);
		expect(swipeable.props.containerStyle).toEqual({borderRadius: 16});
		expect(
			swipeable.findAll((node) => node.type === Text && node.props.children === 'Fila')
		).not.toHaveLength(0);
	});

	it('applies the style to the row and clips with its radius', () => {
		const style = {borderRadius: 8, elevation: 2, backgroundColor: base.white};
		const tree = render({rightActions: [remove], style});

		expect(tree.root.findAllByType(View)[0].props.style).toEqual([{borderRadius: 16}, style]);
		expect(getSwipeable(tree).props.containerStyle).toEqual({borderRadius: 8});
	});

	it('does not let a side without actions be swiped', () => {
		const swipeable = getSwipeable(render({rightActions: [remove]}));

		expect(swipeable.props.renderRightActions).toEqual(expect.any(Function));
		expect(swipeable.props.renderLeftActions).toBeUndefined();
	});

	it('renders every action of both sides with icon and title', () => {
		const tree = render({rightActions: [edit, remove], leftActions: [remove]});
		const buttons = getButtons(tree);

		expect(buttons).toHaveLength(3);
		expect(buttons[1].findByType(Icon).props).toEqual(
			expect.objectContaining({name: 'edit', color: base.white})
		);
		expect(buttons[1].findByType(Typography).props.children).toBe('Editar');
	});

	it('renders the button with the action color, testID and gesture-handler pressable', () => {
		const [button] = getButtons(render({rightActions: [remove]}));

		expect(button.props.isGestureHandler).toBe(true);
		expect(button.props.testID).toBe('remove-action');
		expect(button.props.accessibilityLabel).toBe('Eliminar');
		expect(button.props.style).toEqual(expect.arrayContaining([{backgroundColor: '#FF4343'}]));
	});

	it('uses primary as the default button color', () => {
		const [button] = getButtons(render({rightActions: [edit]}));

		expect(button.props.style).toEqual(expect.arrayContaining([{backgroundColor: primary.main}]));
	});

	it('uses the index as key when the action has neither key nor id', () => {
		// React still renders children with duplicated keys and only warns, so the warning is what proves the key.
		const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
		const noKey: SwipeableAction = {title: 'Posicionar', icon: 'check_circle', onPress: jest.fn()};

		expect(getButtons(render({rightActions: [noKey, noKey]}))).toHaveLength(2);
		expect(consoleError).not.toHaveBeenCalled();

		consoleError.mockRestore();
	});

	it('closes the row before running the action', () => {
		const calls: string[] = [];
		const action: SwipeableAction = {
			title: 'Eliminar',
			icon: 'trash',
			onPress: () => calls.push('onPress'),
		};
		const tree = render({rightActions: [action]});
		getRow(tree).close.mockImplementation(() => calls.push('close'));

		act(() => getButtons(tree)[0].props.onPress());

		expect(calls).toEqual(['close', 'onPress']);
	});

	describe('one open row at a time', () => {
		it('closes the open row when another row opens', () => {
			const first = render({rightActions: [remove]});
			const second = render({rightActions: [remove]});

			act(() => getSwipeable(first).props.onSwipeableWillOpen());
			act(() => getSwipeable(second).props.onSwipeableWillOpen());

			expect(getRow(first).close).toHaveBeenCalledTimes(1);
			expect(getRow(second).close).not.toHaveBeenCalled();

			// Leaves the shared state clean for the next tests.
			act(() => getSwipeable(second).props.onSwipeableClose());
		});

		it('does not close a row that was already closed', () => {
			const first = render({rightActions: [remove]});
			const second = render({rightActions: [remove]});

			act(() => getSwipeable(first).props.onSwipeableWillOpen());
			act(() => getSwipeable(first).props.onSwipeableClose());
			act(() => getSwipeable(second).props.onSwipeableWillOpen());

			expect(getRow(first).close).not.toHaveBeenCalled();

			act(() => getSwipeable(second).props.onSwipeableClose());
		});

		it('forgets an open row that loses all its actions', () => {
			let first: ReactTestRenderer;
			act(() => {
				first = create(
					<SwipeableActions rightActions={[remove]}>
						<Text>Fila</Text>
					</SwipeableActions>
				);
			});
			const firstRow = getRow(first!);
			const second = render({rightActions: [remove]});

			act(() => getSwipeable(first!).props.onSwipeableWillOpen());
			act(() =>
				first!.update(
					<SwipeableActions rightActions={[]}>
						<Text>Fila</Text>
					</SwipeableActions>
				)
			);
			act(() => getSwipeable(second).props.onSwipeableWillOpen());

			expect(firstRow.close).not.toHaveBeenCalled();

			act(() => getSwipeable(second).props.onSwipeableClose());
		});

		it('forgets a row unmounted while open', () => {
			const first = render({rightActions: [remove]});
			const firstRow = getRow(first);
			const second = render({rightActions: [remove]});

			act(() => getSwipeable(first).props.onSwipeableWillOpen());
			act(() => first.unmount());
			act(() => getSwipeable(second).props.onSwipeableWillOpen());

			expect(firstRow.close).not.toHaveBeenCalled();

			act(() => getSwipeable(second).props.onSwipeableClose());
		});
	});
	describe('card shape while open', () => {
		const Reanimated = require('react-native-reanimated');
		type React2 = (isOpen: boolean, wasOpen: boolean | null) => void;
		let reactions: React2[];

		beforeEach(() => {
			reactions = [];
			jest.spyOn(Reanimated, 'useAnimatedReaction').mockImplementation((...args: unknown[]) => {
				reactions.push(args[1] as React2);
			});
		});

		afterEach(() => jest.restoreAllMocks());

		const renderCard = (children: React.ReactNode) => {
			let tree: ReactTestRenderer;
			act(() => {
				tree = create(<SwipeableActions rightActions={[remove]}>{children}</SwipeableActions>);
			});
			return tree!;
		};
		const getCard = (tree: ReactTestRenderer) => tree.root.findByProps({testID: 'card'});
		const openRight = (isOpen: boolean) =>
			act(() => reactions[reactions.length - 1](isOpen, !isOpen));

		it('squares the card side next to the open actions and restores it on close', () => {
			const tree = renderCard(<View testID="card" style={{borderRadius: 16}} />);

			openRight(true);
			expect(getCard(tree).props.style).toEqual([
				{borderRadius: 16},
				{borderTopRightRadius: 0, borderBottomRightRadius: 0},
			]);

			openRight(false);
			expect(getCard(tree).props.style).toEqual({borderRadius: 16});
		});

		it('leaves a Fragment untouched, since it takes no style', () => {
			const tree = renderCard(
				<>
					<View testID="card" style={{borderRadius: 16}} />
				</>
			);

			openRight(true);
			expect(getCard(tree).props.style).toEqual({borderRadius: 16});
		});

		it('leaves children that are not an element untouched', () => {
			const tree = renderCard('Fila');

			openRight(true);
			expect(tree.root.findAllByType(ReanimatedSwipeable)).toHaveLength(1);
		});
	});
});
