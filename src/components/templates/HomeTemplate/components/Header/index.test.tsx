import React from 'react';
import {create} from 'react-test-renderer';
import MenuButton from 'atoms/MenuButton';
import ClientAvatar from 'molecules/ClientAvatar';
import Header from './index';

const defaultProps = {
	onMenuPress: jest.fn(),
};

const client = {name: 'Janis Commerce', logoUrl: 'https://example.com/logo.png'};

describe('Header component', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('renders correctly with required props', () => {
		const {toJSON} = create(<Header {...defaultProps} />);
		expect(toJSON()).toBeTruthy();
	});

	it('builds the client avatar from the client', () => {
		const {root} = create(<Header {...defaultProps} client={client} />);
		expect(root.findByType(ClientAvatar).props.client).toBe(client);
	});

	it('calls onMenuPress when menu button is pressed', () => {
		const {root} = create(<Header {...defaultProps} testID="header" />);
		const menuButton = root.findByProps({testID: 'header-menu'});
		menuButton.props.onPress();
		expect(defaultProps.onMenuPress).toHaveBeenCalledTimes(1);
	});

	it('hides the menu button without onMenuPress', () => {
		const {root} = create(<Header />);
		expect(root.findAllByType(MenuButton)).toHaveLength(0);
	});

	it('does not render the avatar without a client', () => {
		const {root} = create(<Header {...defaultProps} />);
		expect(root.findAllByType(ClientAvatar)).toHaveLength(0);
	});

	it('does not render the avatar without a client name', () => {
		const {root} = create(<Header {...defaultProps} client={{name: ''}} />);
		expect(root.findAllByType(ClientAvatar)).toHaveLength(0);
	});
});
