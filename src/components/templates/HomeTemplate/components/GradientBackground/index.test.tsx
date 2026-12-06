import React from 'react';
import {StyleSheet, View} from 'react-native';
import {create} from 'react-test-renderer';
import Svg from 'react-native-svg';
import {secondaryBlue} from 'theme/palette';
import GradientBackground from './index';

describe('GradientBackground component', () => {
	it('fades vertically from the secondary blue to its light shade', () => {
		const {root} = create(<GradientBackground />);
		const style = StyleSheet.flatten(root.findByType(View).props.style);
		expect(style).toMatchObject({
			backgroundColor: secondaryBlue.light,
			experimental_backgroundImage: `linear-gradient(to bottom, ${secondaryBlue.main} 0%, ${secondaryBlue.light} 80%)`,
		});
	});

	it('draws the gradient natively instead of with react-native-svg', () => {
		const {root} = create(<GradientBackground />);
		expect(root.findAllByType(Svg)).toHaveLength(0);
	});
});
