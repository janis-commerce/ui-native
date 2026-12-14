import React, {useState} from 'react';
import {Dimensions, Platform, StyleSheet, View} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';
import SwipeUpModal, {SwipeUpModalProvider} from 'atoms/SwipeUpModal';
import {SwipeUpFlatList} from 'atoms/SwipeUp/childComponents';
import Typography from 'atoms/Typography';
import Button from 'molecules/Button';
import ErrorBoundary from 'molecules/ErrorBoundary';
import LayoutWithBottomButtons from 'molecules/LayoutWithBottomButtons';
import {configToast} from 'molecules/Toast';

const styles = StyleSheet.create({
	// On web the story box does not stretch, so the provider is forced to the window height like it
	// is in the apps. On device that height would push the sheet below the Storybook toolbar.
	root: {
		flex: 1,
		...(Platform.OS === 'web' && {minHeight: Dimensions.get('window').height}),
	},
	screen: {
		flex: 1,
		padding: 16,
		gap: 12,
	},
	sheetContent: {
		padding: 16,
		gap: 12,
	},
	listItem: {
		paddingVertical: 12,
		paddingHorizontal: 16,
	},
});

// Same layout the apps use: the provider wraps only the app content so the Toast stays above any sheet.
const withProvider = (Story) => (
	<GestureHandlerRootView style={styles.root}>
		<SwipeUpModalProvider>
			<Story />
		</SwipeUpModalProvider>
		<Toast config={configToast} position="bottom" />
	</GestureHandlerRootView>
);

export default {
	title: 'Components/SwipeUpModal',
	parameters: {layout: 'fullscreen'},
};

const SheetContent = ({title, children}) => (
	<View style={styles.sheetContent}>
		<Typography type="title" size="large">
			{title}
		</Typography>
		{children}
	</View>
);

export const FitsContent = ({showBackdrop}) => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<View style={styles.screen}>
			<Button value="Open sheet" onPress={() => setIsOpen(true)} />
			<SwipeUpModal isOpen={isOpen} onClose={() => setIsOpen(false)} showBackdrop={showBackdrop}>
				<SheetContent title="Fits its content">
					<Typography>Close it by dragging down or tapping the backdrop.</Typography>
				</SheetContent>
			</SwipeUpModal>
		</View>
	);
};
FitsContent.storyName = 'fits content height';
FitsContent.args = {showBackdrop: true};
FitsContent.argTypes = {showBackdrop: {control: {type: 'boolean'}}};
FitsContent.decorators = [withProvider];

const listData = Array.from({length: 30}, (_, index) => ({
	id: String(index),
	label: `Item ${index + 1}`,
}));

export const WithSnapPointsAndList = () => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<View style={styles.screen}>
			<Button value="Open list" onPress={() => setIsOpen(true)} />
			<SwipeUpModal isOpen={isOpen} onClose={() => setIsOpen(false)} snapPoints={['50%', '90%']}>
				<SwipeUpFlatList
					data={listData}
					keyExtractor={(item) => item.id}
					renderItem={({item}) => <Typography style={styles.listItem}>{item.label}</Typography>}
				/>
			</SwipeUpModal>
		</View>
	);
};
WithSnapPointsAndList.storyName = 'snap points with a scrollable list';
WithSnapPointsAndList.decorators = [withProvider];

export const OpenOnMount = () => {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<View style={styles.screen}>
			<Typography>The sheet opens with the screen and must stay open.</Typography>
			<Button value="Open again" onPress={() => setIsOpen(true)} />
			<SwipeUpModal isOpen={isOpen} onClose={() => setIsOpen(false)}>
				<SheetContent title="Opened on mount">
					<Typography>It does not close by itself once the opening animation ends.</Typography>
				</SheetContent>
			</SwipeUpModal>
		</View>
	);
};
OpenOnMount.storyName = 'open on mount';
OpenOnMount.decorators = [withProvider];

export const ToastAboveSheet = () => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<View style={styles.screen}>
			<Button value="Open sheet" onPress={() => setIsOpen(true)} />
			<SwipeUpModal isOpen={isOpen} onClose={() => setIsOpen(false)}>
				<SheetContent title="Error message">
					<Button
						value="Show error toast"
						color="error"
						onPress={() =>
							Toast.show({type: 'error', text2: 'Something went wrong', props: {showIcon: true}})
						}
					/>
				</SheetContent>
			</SwipeUpModal>
		</View>
	);
};
ToastAboveSheet.storyName = 'toast above the sheet';
ToastAboveSheet.decorators = [withProvider];

export const CloseFromScreen = () => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<View style={styles.screen}>
			<Button value="Open sheet" onPress={() => setIsOpen(true)} />
			<Button value="Close from the screen" variant="outlined" onPress={() => setIsOpen(false)} />
			<SwipeUpModal isOpen={isOpen} onClose={() => setIsOpen(false)} showBackdrop={false}>
				<SheetContent title="Closed by the screen">
					<Typography>It must leave with the closing animation.</Typography>
				</SheetContent>
			</SwipeUpModal>
		</View>
	);
};
CloseFromScreen.storyName = 'close from the screen';
CloseFromScreen.decorators = [withProvider];

export const NotDismissible = () => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<View style={styles.screen}>
			<Button value="Open sheet" onPress={() => setIsOpen(true)} />
			<SwipeUpModal isOpen={isOpen} isDismissible={false}>
				<SheetContent title="Confirm to continue">
					<Typography>
						Dragging down, tapping the backdrop or pressing back does not close it.
					</Typography>
					<Button value="Confirm" onPress={() => setIsOpen(false)} />
				</SheetContent>
			</SwipeUpModal>
		</View>
	);
};
NotDismissible.storyName = 'not dismissible';
NotDismissible.decorators = [withProvider];

export const TwoSheets = ({stackBehavior}) => {
	const [isFirstOpen, setIsFirstOpen] = useState(false);
	const [isSecondOpen, setIsSecondOpen] = useState(false);

	return (
		<View style={styles.screen}>
			<Typography>{`First: ${isFirstOpen ? 'open' : 'closed'} · Second: ${
				isSecondOpen ? 'open' : 'closed'
			}`}</Typography>
			<Button value="Open first sheet" onPress={() => setIsFirstOpen(true)} />
			<SwipeUpModal isOpen={isFirstOpen} onClose={() => setIsFirstOpen(false)}>
				<SheetContent title="First sheet">
					<Button value="Open second sheet" onPress={() => setIsSecondOpen(true)} />
				</SheetContent>
			</SwipeUpModal>
			<SwipeUpModal
				isOpen={isSecondOpen}
				onClose={() => setIsSecondOpen(false)}
				stackBehavior={stackBehavior}>
				<SheetContent title="Second sheet">
					<Typography>Closing it brings the first one back.</Typography>
					<Button value="Close second sheet" onPress={() => setIsSecondOpen(false)} />
				</SheetContent>
			</SwipeUpModal>
		</View>
	);
};
TwoSheets.storyName = 'two sheets';
TwoSheets.args = {stackBehavior: 'replace'};
TwoSheets.argTypes = {stackBehavior: {options: ['replace', 'push'], control: {type: 'radio'}}};
TwoSheets.decorators = [withProvider];

export const FastToggle = () => {
	const [isOpen, setIsOpen] = useState(false);

	const openAndCloseRightAway = () => {
		setIsOpen(true);
		setTimeout(() => setIsOpen(false), 50);
	};

	return (
		<View style={styles.screen}>
			<Typography>{`isOpen: ${isOpen}`}</Typography>
			<Button value="Open and close in 50 ms" onPress={openAndCloseRightAway} />
			<SwipeUpModal isOpen={isOpen} onClose={() => setIsOpen(false)}>
				<SheetContent title="Fast toggle">
					<Typography>If you can read this while isOpen is false, the close was lost.</Typography>
				</SheetContent>
			</SwipeUpModal>
		</View>
	);
};
FastToggle.storyName = 'open and close right away';
FastToggle.decorators = [withProvider];

export const CoversBottomBar = () => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<LayoutWithBottomButtons
			style={styles.root}
			buttons={[
				{icon: 'camera', onPress: () => {}, color: 'black', width: '50%'},
				{icon: 'check_light', onPress: () => {}, color: 'success', width: '50%'},
			]}>
			<View style={styles.screen}>
				<Button value="Open sheet" onPress={() => setIsOpen(true)} />
				<SwipeUpModal isOpen={isOpen} onClose={() => setIsOpen(false)}>
					<SheetContent title="Above the bottom bar">
						<Typography>The bottom buttons stay below the sheet and the backdrop.</Typography>
					</SheetContent>
				</SwipeUpModal>
			</View>
		</LayoutWithBottomButtons>
	);
};
CoversBottomBar.storyName = 'covers the bottom bar';
CoversBottomBar.decorators = [withProvider];

export const WithoutProvider = () => (
	<ErrorBoundary renderErrorComponent={(errorMessage) => <Typography>{errorMessage}</Typography>}>
		<SwipeUpModal isOpen>
			<Typography>Never rendered</Typography>
		</SwipeUpModal>
	</ErrorBoundary>
);
WithoutProvider.storyName = 'without provider';
