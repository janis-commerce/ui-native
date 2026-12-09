import {useBottomSheetModalInternal} from '@gorhom/bottom-sheet';

// The library throws a bare string that never names the provider the app has to mount.
const useAssertProvider = () => {
	if (!useBottomSheetModalInternal(true)) {
		throw new Error('SwipeUpModal must be used inside SwipeUpModalProvider');
	}
};

export default useAssertProvider;
