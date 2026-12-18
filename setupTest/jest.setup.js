/* eslint-disable no-undef */
jest.mock('react', () => {
	const react = jest.requireActual('react');
	return {
		...react,
		useState: jest.fn(react.useState),
		useEffect: jest.fn(react.useEffect),
		useRef: jest.fn(react.useRef),
	};
});

jest.mock('react-native-reanimated', () => {
	const Reanimated = require('react-native-reanimated/mock');
	Reanimated.default.call = () => {};

	return Reanimated;
});

jest.mock('@gorhom/bottom-sheet', () => {
	const react = require('react-native');
	const {createContext, createElement, forwardRef, useImperativeHandle} = require('react');
	const mockModalContext = createContext(null);
	const mockBottomSheetModal = forwardRef(({children, ...props}, ref) => {
		useImperativeHandle(ref, () => mockBottomSheetModal.methods);
		return createElement(react.View, props, children);
	});
	mockBottomSheetModal.methods = {present: jest.fn(), dismiss: jest.fn()};
	return {
		__esModule: true,
		default: react.View,
		BottomSheetScrollView: react.ScrollView,
		BottomSheetFlatList: react.FlatList,
		BottomSheetView: react.View,
		BottomSheetBackdrop: react.View,
		BottomSheetModal: mockBottomSheetModal,
		BottomSheetModalProvider: ({children}) =>
			createElement(mockModalContext.Provider, {value: {}}, children),
		useBottomSheetModalInternal: () => require('react').useContext(mockModalContext),
		useBottomSheetDynamicSnapPoints: () => ({
			animatedSnapPoints: {value: []},
			animatedHandleHeight: {value: 0},
			animatedContentHeight: {value: 0},
			handleContentLayout: jest.fn(),
		}),
	};
});

jest.mock('react-native-gesture-handler', () => {
	const View = require('react-native').View;
	return {
		Swipeable: View,
		DrawerLayout: View,
		State: {},
		ScrollView: View,
		Slider: View,
		Switch: View,
		TextInput: View,
		ToolbarAndroid: View,
		ViewPagerAndroid: View,
		DrawerLayoutAndroid: View,
		WebView: View,
		NativeViewGestureHandler: View,
		TapGestureHandler: View,
		FlingGestureHandler: View,
		ForceTouchGestureHandler: View,
		LongPressGestureHandler: View,
		PanGestureHandler: View,
		PinchGestureHandler: View,
		RotationGestureHandler: View,
		RawButton: View,
		BaseButton: View,
		RectButton: View,
		BorderlessButton: View,
		FlatList: View,
		gestureHandlerRootHOC: jest.fn((Component) => Component),
		GestureHandlerRootView: View,
		Directions: {},
		// Delegate Pressable to RN core to preserve onPress behavior in tests
		Pressable: require('react-native').Pressable,
	};
});

// Renders both action panels inline so tests reach the buttons without simulating a drag.
// Each instance gets its own close/openLeft/openRight/reset mocks through the ref, also exposed
// as the `swipeableMethods` prop of the rendered View so tests can assert on them.
jest.mock('react-native-gesture-handler/ReanimatedSwipeable', () => {
	const React = require('react');
	const {View} = require('react-native');
	const MockReanimatedSwipeable = React.forwardRef(
		({children, renderLeftActions, renderRightActions, ...props}, ref) => {
			const methods = React.useMemo(
				() => ({close: jest.fn(), openLeft: jest.fn(), openRight: jest.fn(), reset: jest.fn()}),
				[]
			);
			React.useImperativeHandle(ref, () => methods, [methods]);
			return React.createElement(
				View,
				{...props, swipeableMethods: methods},
				renderLeftActions ? renderLeftActions(undefined, undefined, methods) : null,
				children,
				renderRightActions ? renderRightActions(undefined, undefined, methods) : null
			);
		}
	);
	return {
		__esModule: true,
		default: MockReanimatedSwipeable,
		SwipeDirection: {LEFT: 'left', RIGHT: 'right'},
	};
});

jest.mock('react-native-safe-area-context', () => {
	const View = require('react-native').View;
	return {
		SafeAreaProvider: ({children}) => children,
		SafeAreaView: View,
	};
});

jest.mock('react-native-toast-message', () => ({
	show: jest.fn(),
	hide: jest.fn(),
	setRef: jest.fn(),
}));

jest.mock('react-native-date-picker', () => {
	const React = require('react');
	const MockDatePicker = (props) => React.createElement('RNDatePicker', props);
	return {
		__esModule: true,
		default: MockDatePicker,
	};
});

jest.spyOn(console, 'warn').mockImplementation(() => {});

// React 19 no longer mounts synchronously outside act(), so create() would return an unmounted renderer.
jest.mock('react-test-renderer', () => {
	const testLib = jest.requireActual('react-test-renderer');
	const create = (...args) => {
		let renderer;
		testLib.act(() => {
			renderer = testLib.create(...args);
		});
		return renderer;
	};
	return {...testLib, create};
});
