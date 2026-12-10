import React from 'react';
import {create, act} from 'react-test-renderer';
import {View} from 'react-native';
import Skeleton from 'atoms/Skeleton';
import Svg from 'atoms/Svg';
import Avatar from 'molecules/Avatar';
import ClientAvatar from 'molecules/ClientAvatar';
import {white} from 'theme/palette';
import Menu from './index';

const defaultProps = {
	userInfo: {
		name: 'Juan Carlos',
		email: 'juan@janis.com',
		avatarPlaceholder: 'JC',
	},
	menuItems: [
		{id: 'notifications', icon: 'bell', title: 'Notificaciones', onPress: jest.fn(), badge: 3},
		{id: 'settings', icon: 'gear', title: 'Configuración', onPress: jest.fn()},
	],
	onLogout: jest.fn(),
	logoutLabel: 'Cerrar sesión',
	versionLabel: 'Versión 1.0.0',
};

describe('Menu component', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('renders correctly with required props', () => {
		const {toJSON} = create(<Menu {...defaultProps} />);
		expect(toJSON()).toBeTruthy();
	});

	it('returns null when userInfo is missing name', () => {
		const {toJSON} = create(
			<Menu {...defaultProps} userInfo={{...defaultProps.userInfo, name: ''}} />
		);
		expect(toJSON()).toBeNull();
	});

	it('renders header extra content when provided', () => {
		const {root} = create(
			<Menu {...defaultProps} headerExtra={<View testID="warehouse-selector" />} />
		);
		expect(root.findByProps({testID: 'warehouse-selector'})).toBeTruthy();
	});

	it('renders all menu items', () => {
		const tree = create(<Menu {...defaultProps} />);
		const json = JSON.stringify(tree.toJSON());
		expect(json).toContain('Notificaciones');
		expect(json).toContain('Configuración');
	});

	it('renders logout button', () => {
		const tree = create(<Menu {...defaultProps} testID="drawer" />);
		const json = JSON.stringify(tree.toJSON());
		expect(json).toContain('Cerrar sesión');
	});

	it('renders the version label it receives', () => {
		const tree = create(<Menu {...defaultProps} />);
		const json = JSON.stringify(tree.toJSON());
		expect(json).toContain('Versión 1.0.0');
	});

	it('renders with custom logout label', () => {
		const tree = create(<Menu {...defaultProps} logoutLabel="Salir" />);
		const json = JSON.stringify(tree.toJSON());
		expect(json).toContain('Salir');
	});

	it('renders with avatar image URL', () => {
		const {toJSON} = create(
			<Menu
				{...defaultProps}
				userInfo={{
					...defaultProps.userInfo,
					avatarUrl: 'https://example.com/avatar.jpg',
				}}
			/>
		);
		expect(toJSON()).toBeTruthy();
	});

	it('falls back to the user name as avatar placeholder', () => {
		const {toJSON} = create(
			<Menu {...defaultProps} userInfo={{name: 'Juan Carlos', email: 'juan@janis.com'}} />
		);
		expect(toJSON()).toBeTruthy();
	});

	it('renders the skeleton instead of the items while loading', () => {
		const tree = create(<Menu {...defaultProps} loading />);
		expect(tree.root.findAllByType(Skeleton).length).toBeGreaterThan(0);
		expect(JSON.stringify(tree.toJSON())).not.toContain('Notificaciones');
		act(() => {
			tree.unmount();
		});
	});

	it('keeps the logout action while loading', () => {
		const tree = create(<Menu {...defaultProps} loading testID="menu" />);
		expect(tree.root.findByProps({testID: 'menu-logout'}).props.title).toBe('Cerrar sesión');
		act(() => {
			tree.unmount();
		});
	});

	it('keeps the logout action when there are no items', () => {
		const {root} = create(<Menu {...defaultProps} menuItems={[]} testID="menu" />);
		expect(root.findByProps({testID: 'menu-logout'})).toBeTruthy();
	});

	it('renders the client with its logo below the user', () => {
		const {root} = create(
			<Menu
				{...defaultProps}
				client={{name: 'Janis Commerce', logoUrl: 'https://example.com/logo.png'}}
				testID="menu"
			/>
		);
		const clientRow = root.findByProps({testID: 'menu-client'});
		const clientAvatar = clientRow.findByType(ClientAvatar);
		expect(clientAvatar.props.client).toEqual({
			name: 'Janis Commerce',
			logoUrl: 'https://example.com/logo.png',
		});
		expect(clientRow.findByProps({children: 'Janis Commerce'})).toBeTruthy();
	});

	it('uses white.dark as the user avatar background when the app sends none', () => {
		const {root} = create(<Menu {...defaultProps} />);
		expect(root.findByType(Avatar).props.bgColor).toBe(white.dark);
	});

	it('uses the user avatar background color the app sends', () => {
		const {root} = create(
			<Menu {...defaultProps} userInfo={{...defaultProps.userInfo, avatarBgColor: '#123456'}} />
		);
		expect(root.findByType(Avatar).props.bgColor).toBe('#123456');
	});

	it('does not render the client without a client name', () => {
		const {root} = create(<Menu {...defaultProps} client={{name: ''}} testID="menu" />);
		expect(root.findAllByProps({testID: 'menu-client'})).toHaveLength(0);
	});

	it('shows the Janis Commerce logo next to the version', () => {
		const {root} = create(<Menu {...defaultProps} />);
		expect(root.findByType(Svg).props.name).toBe('janis-commerce-logo');
	});

	it('passes the design size to the logo, which Svg scales itself', () => {
		const {root} = create(<Menu {...defaultProps} />);
		const logo = root.findByType(Svg);
		expect(logo.props.width).toBe(94);
		expect(logo.props.height).toBe(22);
	});
});
