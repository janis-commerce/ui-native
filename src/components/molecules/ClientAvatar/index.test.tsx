import React from 'react';
import {create, act} from 'react-test-renderer';
import {StyleSheet, View} from 'react-native';
import Image from 'atoms/Image';
import Avatar from 'molecules/Avatar';
import {white} from 'theme/palette';
import {horizontalScale, moderateScale} from 'scale';
import ClientAvatar from './index';

const client = {name: 'Janis Commerce', logoUrl: 'https://example.com/logo.png'};

describe('ClientAvatar', () => {
	it('shows the whole logo scaled down inside a circle with the client color', () => {
		const {root} = create(<ClientAvatar client={{...client, bgColor: '#FF6E08'}} size={36} />);
		const circle = root.findByType(View);
		const logo = root.findByType(Image);

		const plainAvatar = create(<Avatar customSize={36} placeholder="DM" />).root.findByType(View);
		const {width, height, borderRadius} = StyleSheet.flatten(plainAvatar.props.style);

		expect(StyleSheet.flatten(circle.props.style)).toMatchObject({
			width,
			height,
			borderRadius,
			backgroundColor: '#FF6E08',
		});
		expect(logo.props.source).toEqual({uri: 'https://example.com/logo.png'});
		expect(logo.props.resizeMode).toBe('contain');
		expect(logo.props.style).toEqual({
			width: horizontalScale(28.8),
			height: moderateScale(28.8),
		});
	});

	it('applies the style to the logo circle', () => {
		const {root} = create(<ClientAvatar client={client} size={36} style={{marginLeft: 8}} />);
		expect(StyleSheet.flatten(root.findByType(View).props.style).marginLeft).toBe(8);
	});

	it('falls back to white.dark when the client color is missing', () => {
		const {root} = create(<ClientAvatar client={{...client, bgColor: ''}} size={36} />);
		expect(StyleSheet.flatten(root.findByType(View).props.style).backgroundColor).toBe(white.dark);
	});

	it('shows full size initials when the client has no logo', () => {
		const {root} = create(<ClientAvatar client={{name: 'Janis Commerce'}} size={36} />);
		const avatar = root.findByType(Avatar);
		expect(avatar.props.customSize).toBe(36);
		expect(avatar.props.imageUrl).toBeUndefined();
		expect(avatar.props.bgColor).toBe(white.dark);
	});

	it('shows full size initials when the logo fails to load', () => {
		const {root} = create(<ClientAvatar client={{...client, bgColor: '#FF6E08'}} size={36} />);
		act(() => {
			root.findByType(Image).props.onError();
		});
		const avatar = root.findByType(Avatar);
		expect(avatar.props.customSize).toBe(36);
		expect(avatar.props.imageUrl).toBeUndefined();
		expect(avatar.props.bgColor).toBe('#FF6E08');
	});
});
