import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import SwipeableActions from 'molecules/SwipeableActions';
import MainCardList from 'molecules/MainCardList';
import Icon from 'atoms/Icon';
import StatusChip from 'atoms/StatusChip';
import Typography from 'atoms/Typography';
import {black, error, grey, primary, success, warning} from 'theme/palette';

export default {
	title: 'Components/SwipeableActions',
};

const styles = StyleSheet.create({
	screen: {
		width: '100%',
		maxWidth: 400,
		paddingVertical: 16,
		backgroundColor: '#F4F6FA',
	},
	cardWrapper: {
		paddingHorizontal: 16,
		marginBottom: 12,
	},
	cardRow: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	cardDetail: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	cardDetailText: {
		marginLeft: 6,
	},
	hint: {
		paddingHorizontal: 16,
	},
});

const statusConfig = {
	pending: {label: 'Pendiente', color: warning.main},
	started: {label: 'Iniciado', color: primary.main},
	positioned: {label: 'Posicionado', color: success.main},
};

const MovementCard = ({movement}) => (
	<MainCardList
		displayId={movement.id}
		blocks={[
			{
				component: (
					<View style={styles.cardDetail}>
						<Icon name="location_marker" size={16} color={grey[600]} />
						<Typography type="body" size="medium" color={grey[600]} style={styles.cardDetailText}>
							{`${movement.origin} → ${movement.destination}`}
						</Typography>
					</View>
				),
			},
		]}>
		<View style={styles.cardRow}>
			<Typography type="body" size="large" color={black.main}>
				{movement.product}
			</Typography>
			<StatusChip background={statusConfig[movement.status].color}>
				{statusConfig[movement.status].label}
			</StatusChip>
		</View>
	</MainCardList>
);

const Screen = ({children}) => (
	<GestureHandlerRootView style={styles.screen}>{children}</GestureHandlerRootView>
);

const Card = ({movement, ...props}) => (
	<View style={styles.cardWrapper}>
		<SwipeableActions {...props}>
			<MovementCard movement={movement} />
		</SwipeableActions>
	</View>
);

const Hint = ({children}) => (
	<Typography type="body" size="medium" color={grey[600]} style={styles.hint}>
		{children}
	</Typography>
);

const movement = {
	id: 'MOV-0001',
	product: 'Producto A',
	origin: 'A-01-02',
	destination: 'B-03-01',
	status: 'pending',
};

export const Default = () => (
	<Screen>
		<Card
			movement={movement}
			rightActions={[
				{title: 'Iniciar', icon: 'arrow_circle_right', color: primary.main, onPress: () => {}},
				{title: 'Cancelar', icon: 'cross_small_circle', color: error.main, onPress: () => {}},
			]}
		/>
		<Hint>Deslizá la card hacia la izquierda</Hint>
	</Screen>
);

export const BothSides = () => (
	<Screen>
		<Card
			movement={movement}
			leftActions={[
				{title: 'Cancelar', icon: 'cross_small_circle', color: error.main, onPress: () => {}},
			]}
			rightActions={[
				{title: 'Iniciar', icon: 'arrow_circle_right', color: primary.main, onPress: () => {}},
			]}
		/>
		<Hint>Deslizá la card hacia cualquiera de los dos lados</Hint>
	</Screen>
);

BothSides.storyName = 'Both sides';

export const WithoutActions = () => (
	<Screen>
		<Card movement={{...movement, status: 'positioned'}} rightActions={[]} />
		<Hint>Sin acciones: la card no se desliza</Hint>
	</Screen>
);

WithoutActions.storyName = 'Without actions';

const initialMovements = [
	movement,
	{
		id: 'MOV-0002',
		product: 'Producto B',
		origin: 'A-02-04',
		destination: 'C-01-01',
		status: 'started',
	},
	{
		id: 'MOV-0003',
		product: 'Producto C',
		origin: 'B-01-03',
		destination: 'B-02-02',
		status: 'pending',
	},
	{
		id: 'MOV-0004',
		product: 'Producto D',
		origin: 'C-04-01',
		destination: 'A-01-01',
		status: 'positioned',
	},
];

export const List = () => {
	const [movements, setMovements] = useState(initialMovements);
	const [lastAction, setLastAction] = useState('');

	const setStatus = (id, status) =>
		setMovements((current) => current.map((item) => (item.id === id ? {...item, status} : item)));

	const getActions = (item) => {
		if (item.status === 'pending') {
			return [
				{
					title: 'Iniciar',
					icon: 'arrow_circle_right',
					color: primary.main,
					onPress: () => {
						setStatus(item.id, 'started');
						setLastAction(`${item.id} iniciado`);
					},
				},
				{
					title: 'Cancelar',
					icon: 'cross_small_circle',
					color: error.main,
					onPress: () => {
						setMovements((current) => current.filter(({id}) => id !== item.id));
						setLastAction(`${item.id} cancelado`);
					},
				},
			];
		}
		if (item.status === 'started') {
			return [
				{
					title: 'Posicionar',
					icon: 'check_circle',
					color: success.main,
					onPress: () => {
						setStatus(item.id, 'positioned');
						setLastAction(`${item.id} posicionado`);
					},
				},
			];
		}
		// Positioned movements have no actions, so the card doesn't swipe.
		return [];
	};

	return (
		<Screen>
			{movements.map((item) => (
				<Card key={item.id} movement={item} rightActions={getActions(item)} />
			))}
			<Hint>
				{lastAction
					? `Última acción: ${lastAction}`
					: 'Abrí una card y después otra: la primera se cierra'}
			</Hint>
		</Screen>
	);
};
