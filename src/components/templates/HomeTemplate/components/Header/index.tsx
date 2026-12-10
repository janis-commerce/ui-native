import React, {FC} from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import MenuButton from 'atoms/MenuButton';
import ClientAvatar from 'molecules/ClientAvatar';
import type {ClientInfo} from 'ts/interfaces/client';
import {base, black} from 'theme/palette';
import {moderateScale, horizontalScale, scaledForDevice} from 'scale';
import {composeTestID} from 'utils';

export interface HeaderProps {
	onMenuPress?: () => void;
	client?: ClientInfo;
	style?: ViewStyle;
	testID?: string;
}

const validPaddingHorizontal = scaledForDevice(16, horizontalScale);
const validPaddingVertical = scaledForDevice(10, moderateScale);
const validAvatarSize = scaledForDevice(36, moderateScale);

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: validPaddingHorizontal,
		paddingVertical: validPaddingVertical,
		backgroundColor: base.white,
		shadowColor: black.main,
		shadowOffset: {width: 0, height: 2},
		shadowOpacity: 0.15,
		shadowRadius: 5,
		elevation: 3,
		zIndex: 1,
	},
	avatar: {
		marginLeft: 'auto',
	},
});

const Header: FC<HeaderProps> = ({onMenuPress, client, style, testID}) => (
	<View style={[styles.container, style]} testID={testID}>
		{!!onMenuPress && <MenuButton onPress={onMenuPress} testID={composeTestID(testID, 'menu')} />}

		{!!client?.name && (
			<ClientAvatar client={client} size={validAvatarSize} style={styles.avatar} />
		)}
	</View>
);

export default React.memo(Header);
