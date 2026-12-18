import React, {FC} from 'react';
import {StyleSheet} from 'react-native';
import BaseButton from 'atoms/BaseButton';
import Icon from 'atoms/Icon';
import Typography from 'atoms/Typography';
import {base, primary} from 'theme/palette';
import {horizontalScale, scaledForDevice, verticalScale} from 'scale';
import type {SwipeableAction} from 'molecules/SwipeableActions/types';

// Provisional look until Design defines the action button.
const validMinWidth = scaledForDevice(72, horizontalScale);
const validPaddingHorizontal = scaledForDevice(8, horizontalScale);
const validGap = scaledForDevice(4, verticalScale);

const styles = StyleSheet.create({
	button: {
		minWidth: validMinWidth,
		paddingHorizontal: validPaddingHorizontal,
		height: '100%',
	},
	title: {
		marginTop: validGap,
		textAlign: 'center',
	},
});

interface ActionButtonProps extends Pick<SwipeableAction, 'title' | 'icon' | 'color' | 'testID'> {
	onPress: () => void;
}

const ActionButton: FC<ActionButtonProps> = ({
	title,
	icon,
	color = primary.main,
	testID,
	onPress,
}) => (
	// RN core Pressable can lose onPress inside a swipeable on Android with the new architecture.
	<BaseButton
		isGestureHandler
		onPress={onPress}
		testID={testID}
		accessibilityRole="button"
		accessibilityLabel={title}
		style={[styles.button, {backgroundColor: color}]}>
		<Icon name={icon} size={22} color={base.white} />
		<Typography type="body" size="small" color={base.white} style={styles.title} numberOfLines={2}>
			{title}
		</Typography>
	</BaseButton>
);

export default ActionButton;
