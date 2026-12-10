import React, {FC, useState} from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import Avatar from 'molecules/Avatar';
import type {ClientInfo} from 'ts/interfaces/client';
import {white} from 'theme/palette';
import {horizontalScale, moderateScale, scaledForDevice} from 'scale';

export interface ClientAvatarProps {
	client: ClientInfo;
	size: number;
	style?: ViewStyle;
}

export const LOGO_RATIO = 0.8;

const styles = StyleSheet.create({
	circle: {
		justifyContent: 'center',
		alignItems: 'center',
		overflow: 'hidden',
	},
	logo: {
		borderRadius: 0,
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

	// The inner Avatar is squared off: its own circular clip is what cut the logos.
	return (
		<View style={[styles.circle, circleSize, {backgroundColor: validBgColor}, style]}>
			<Avatar
				customSize={size * LOGO_RATIO}
				imageUrl={client.logoUrl}
				placeholder={client.name}
				bgColor="transparent"
				style={styles.logo}
				onErrorImg={() => setLogoFailed(true)}
			/>
		</View>
	);
};

export default ClientAvatar;
