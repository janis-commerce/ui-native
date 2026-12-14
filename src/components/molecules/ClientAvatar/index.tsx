import React, {FC, useState} from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import Image from 'atoms/Image';
import Avatar from 'molecules/Avatar';
import type {ClientInfo} from 'ts/interfaces/client';
import {white} from 'theme/palette';
import {horizontalScale, moderateScale, scaledForDevice} from 'scale';

export interface ClientAvatarProps {
	client: ClientInfo;
	size: number;
	style?: ViewStyle;
}

const LOGO_RATIO = 0.8;

const styles = StyleSheet.create({
	circle: {
		justifyContent: 'center',
		alignItems: 'center',
		overflow: 'hidden',
	},
});

const ClientAvatar: FC<ClientAvatarProps> = ({client, size, style}) => {
	const [logoFailed, setLogoFailed] = useState(false);
	const validBgColor = client.bgColor || white.dark;

	if (!client.logoUrl || logoFailed) {
		return (
			<Avatar customSize={size} placeholder={client.name} bgColor={validBgColor} style={style} />
		);
	}

	// Same scaling as Avatar so the circle matches the size of the other avatars.
	const circleSize = {
		width: scaledForDevice(size, horizontalScale),
		height: scaledForDevice(size, moderateScale),
		borderRadius: scaledForDevice(size / 2, moderateScale),
	};

	const logoSize = {
		width: scaledForDevice(size * LOGO_RATIO, horizontalScale),
		height: scaledForDevice(size * LOGO_RATIO, moderateScale),
	};

	// contain keeps non-square logos whole instead of cropping them to fill the box.
	return (
		<View style={[styles.circle, circleSize, {backgroundColor: validBgColor}, style]}>
			<Image
				accessibilityRole="image"
				source={{uri: client.logoUrl}}
				resizeMode="contain"
				style={logoSize}
				onError={() => setLogoFailed(true)}
			/>
		</View>
	);
};

export default ClientAvatar;
