import React from 'react';
import {act, create, ReactTestRenderer} from 'react-test-renderer';
import BaseButton from 'atoms/BaseButton';
import type {SwipeableAction} from 'molecules/SwipeableActions/types';
import ActionsPanel from './index';

// The component imports it by name, so spying on the module object reaches it.
const Reanimated = require('react-native-reanimated');

type Reaction = {prepare: () => boolean; react: (isOpen: boolean, wasOpen: boolean | null) => void};

describe('ActionsPanel', () => {
	const remove: SwipeableAction = {
		key: 'remove',
		title: 'Eliminar',
		icon: 'trash',
		onPress: jest.fn(),
	};
	const edit: SwipeableAction = {key: 'edit', title: 'Editar', icon: 'edit', onPress: jest.fn()};
	let reaction: Reaction;

	beforeEach(() => {
		jest.spyOn(Reanimated, 'useAnimatedReaction').mockImplementation((...args: unknown[]) => {
			const [prepare, react] = args as [Reaction['prepare'], Reaction['react']];
			reaction = {prepare, react};
		});
	});

	afterEach(() => jest.restoreAllMocks());

	const render = (props: Partial<React.ComponentProps<typeof ActionsPanel>> = {}) => {
		let tree: ReactTestRenderer;
		act(() => {
			tree = create(
				<ActionsPanel
					side="right"
					actions={[edit, remove]}
					onOpenChange={jest.fn()}
					onPress={jest.fn()}
					{...props}
				/>
			);
		});
		return tree!;
	};

	it('reads the side as open once its progress moves', () => {
		render({progress: {value: 0.4} as never});
		expect(reaction.prepare()).toBe(true);

		render({progress: {value: 0} as never});
		expect(reaction.prepare()).toBe(false);
	});

	it('reads the side as closed without progress', () => {
		render();
		expect(reaction.prepare()).toBe(false);
	});

	it('reports only when the side changes between open and closed', () => {
		const onOpenChange = jest.fn();
		render({side: 'left', onOpenChange});

		reaction.react(true, true);
		expect(onOpenChange).not.toHaveBeenCalled();

		reaction.react(true, false);
		expect(onOpenChange).toHaveBeenCalledWith('left', true);
	});

	it('passes the pressed action', () => {
		const onPress = jest.fn();
		const [, last] = render({onPress}).root.findAllByType(BaseButton);

		act(() => last.props.onPress());

		expect(onPress).toHaveBeenCalledWith(remove);
	});
});
