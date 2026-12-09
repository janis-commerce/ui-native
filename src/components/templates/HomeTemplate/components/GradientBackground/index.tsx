import React, {FC} from 'react';
import {StyleSheet, View} from 'react-native';
import {secondaryBlue} from 'theme/palette';

// On Android, react-native-svg rasterizes this full-screen view into a bitmap rebuilt and re-uploaded to the GPU on every return to Home; the native gradient needs no bitmap.
// backgroundColor is the fallback where experimental_backgroundImage is not drawn: React Native < 0.76 (still allowed by the peer range), iOS on the old architecture and react-native-web.
const GradientBackground: FC = () => (
	<View
		style={[
			StyleSheet.absoluteFill,
			{
				backgroundColor: secondaryBlue.light,
				experimental_backgroundImage: `linear-gradient(to bottom, ${secondaryBlue.main} 0%, ${secondaryBlue.light} 80%)`,
			},
		]}
	/>
);

export default GradientBackground;
