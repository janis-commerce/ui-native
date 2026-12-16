import type {SwipeableMethods} from 'react-native-gesture-handler/ReanimatedSwipeable';
import type {SwipeableAction} from 'molecules/SwipeableActions/types';

type Utils = typeof import('./index');

const createRow = (): SwipeableMethods => ({
	close: jest.fn(),
	openLeft: jest.fn(),
	openRight: jest.fn(),
	reset: jest.fn(),
});

// The open row lives in module state, so each test gets a fresh copy of the module.
const loadUtils = (): Utils => {
	let utils: Utils;
	jest.isolateModules(() => {
		utils = require('./index');
	});
	return utils!;
};

describe('SwipeableActions utils', () => {
	describe('setOpenRow', () => {
		it('does not close anything when no row was open', () => {
			const {setOpenRow} = loadUtils();
			const first = createRow();

			setOpenRow(first);

			expect(first.close).not.toHaveBeenCalled();
		});

		it('closes the row left open when another one opens', () => {
			const {setOpenRow} = loadUtils();
			const first = createRow();
			const second = createRow();

			setOpenRow(first);
			setOpenRow(second);

			expect(first.close).toHaveBeenCalledTimes(1);
			expect(second.close).not.toHaveBeenCalled();
		});

		it('does not close a row that opens again', () => {
			const {setOpenRow} = loadUtils();
			const first = createRow();

			setOpenRow(first);
			setOpenRow(first);

			expect(first.close).not.toHaveBeenCalled();
		});

		it('ignores a missing row', () => {
			const {setOpenRow} = loadUtils();
			const first = createRow();

			setOpenRow(first);
			setOpenRow(null);
			setOpenRow(createRow());

			expect(first.close).toHaveBeenCalledTimes(1);
		});
	});

	describe('clearOpenRow', () => {
		it('forgets the open row, so the next one opens without closing it', () => {
			const {setOpenRow, clearOpenRow} = loadUtils();
			const first = createRow();

			setOpenRow(first);
			clearOpenRow(first);
			setOpenRow(createRow());

			expect(first.close).not.toHaveBeenCalled();
		});

		it('keeps the open row when another row is cleared', () => {
			const {setOpenRow, clearOpenRow} = loadUtils();
			const first = createRow();

			setOpenRow(first);
			clearOpenRow(createRow());
			clearOpenRow(null);
			setOpenRow(createRow());

			expect(first.close).toHaveBeenCalledTimes(1);
		});
	});

	describe('getValidActions', () => {
		const {getValidActions} = loadUtils();
		const valid: SwipeableAction = {title: 'Eliminar', icon: 'trash', onPress: jest.fn()};

		it('returns an empty list when actions are not an array', () => {
			expect(getValidActions(undefined)).toEqual([]);
			expect(getValidActions('actions' as unknown as SwipeableAction[])).toEqual([]);
		});

		describe('with incomplete actions', () => {
			let consoleWarn: jest.SpyInstance;

			beforeEach(() => {
				consoleWarn = jest.spyOn(console, 'warn').mockImplementation(() => {});
			});

			afterEach(() => {
				consoleWarn.mockRestore();
				(global as {__DEV__?: boolean}).__DEV__ = true;
			});

			it('keeps only actions with onPress, title and icon', () => {
				const invalid = [
					{title: 'Eliminar', icon: 'trash'},
					{title: 'Eliminar', icon: 'trash', onPress: 'remove'},
					{icon: 'trash', onPress: jest.fn()},
					{title: 3, icon: 'trash', onPress: jest.fn()},
					{title: 'Eliminar', onPress: jest.fn()},
					{title: 'Eliminar', icon: {}, onPress: jest.fn()},
				] as unknown as SwipeableAction[];

				expect(getValidActions([...invalid, valid])).toEqual([valid]);
			});

			it('warns in development which action was ignored and what it lacks', () => {
				const noPress = {title: 'Eliminar', icon: 'trash'} as unknown as SwipeableAction;
				const empty = {} as unknown as SwipeableAction;

				getValidActions([noPress, empty]);

				expect(consoleWarn).toHaveBeenCalledWith(
					'SwipeableActions: ignored action "Eliminar": missing onPress'
				);
				expect(consoleWarn).toHaveBeenCalledWith(
					'SwipeableActions: ignored action "": missing onPress, title, icon'
				);
			});

			it('does not warn outside development', () => {
				(global as {__DEV__?: boolean}).__DEV__ = false;

				getValidActions([{title: 'Eliminar'} as unknown as SwipeableAction]);

				expect(consoleWarn).not.toHaveBeenCalled();
			});

			it('drops entries left by conditionals without warning', () => {
				const entries = [null, false, undefined, valid] as unknown as SwipeableAction[];

				expect(getValidActions(entries)).toEqual([valid]);
				expect(consoleWarn).not.toHaveBeenCalled();
			});
		});
	});
});

describe('SwipeableActions shape utils', () => {
	const {getSquaredCardStyle, getNextOpenSide} = loadUtils();

	describe('getSquaredCardStyle', () => {
		it('keeps the card as is while no side is open', () => {
			expect(getSquaredCardStyle(null)).toBeNull();
		});

		it('squares the card side next to the open actions', () => {
			expect(getSquaredCardStyle('left')).toEqual({
				borderTopLeftRadius: 0,
				borderBottomLeftRadius: 0,
			});
			expect(getSquaredCardStyle('right')).toEqual({
				borderTopRightRadius: 0,
				borderBottomRightRadius: 0,
			});
		});
	});

	describe('getNextOpenSide', () => {
		it('takes the side that opens', () => {
			expect(getNextOpenSide(null, 'right', true)).toBe('right');
		});

		it('clears the side that closes', () => {
			expect(getNextOpenSide('right', 'right', false)).toBeNull();
		});

		it('keeps the open side when the other one reports closed', () => {
			expect(getNextOpenSide('left', 'right', false)).toBe('left');
		});
	});
});
