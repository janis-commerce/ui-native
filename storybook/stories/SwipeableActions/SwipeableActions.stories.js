import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import SwipeableActions from 'molecules/SwipeableActions';
import MainCardList from 'molecules/MainCardList';
import Icon from 'atoms/Icon';
import StatusChip from 'atoms/StatusChip';
import Typography from 'atoms/Typography';
import {base, black, error, grey, primary, success, warning} from 'theme/palette';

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
	// The row clips the card, so the shadow lives on the row. Without borderRadius it uses 16.
	row: {
		backgroundColor: base.white,
		elevation: 2,
		shadowColor: black.main,
		shadowOpacity: 0.15,
		shadowRadius: 4,
		shadowOffset: {width: 0, height: 2},
	},
	smallRadius: {
		borderRadius: 8,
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
		marginBottom: 8,
	},
});

const statusConfig = {
	pending: {label: 'Pendiente', color: warning.main},
	started: {label: 'Iniciado', color: primary.main},
	positioned: {label: 'Posicionado', color: success.main},
};

const MovementCard = ({movement, style}) => (
	<MainCardList
		style={style}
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

const Card = ({movement, rowStyle, cardStyle, ...props}) => (
	<View style={styles.cardWrapper}>
		<SwipeableActions style={[styles.row, rowStyle]} {...props}>
			<MovementCard movement={movement} style={cardStyle} />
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

const start = {
	title: 'Iniciar',
	icon: 'arrow_circle_right',
	color: primary.main,
	onPress: () => {},
};
const cancel = {
	title: 'Cancelar',
	icon: 'cross_small_circle',
	color: error.main,
	onPress: () => {},
};

// One card per case. The row radius comes from style; the card has to use the same one.
export const Variants = () => (
	<Screen>
		<Hint>Radio 16 por defecto (sin borderRadius en style)</Hint>
		<Card movement={movement} rightActions={[start]} />
		<Hint>Radio 8 (style de la fila y de la card)</Hint>
		<Card
			movement={{...movement, id: 'MOV-0002'}}
			rowStyle={styles.smallRadius}
			cardStyle={styles.smallRadius}
			rightActions={[start]}
		/>
		<Hint>Acciones en ambos lados</Hint>
		<Card movement={{...movement, id: 'MOV-0003'}} leftActions={[cancel]} rightActions={[start]} />
		<Hint>Más de una acción</Hint>
		<Card movement={{...movement, id: 'MOV-0004'}} rightActions={[start, cancel]} />
	</Screen>
);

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

	const cancel = (item) => ({
		title: 'Cancelar',
		icon: 'cross_small_circle',
		color: error.main,
		onPress: () => {
			setMovements((current) => current.filter(({id}) => id !== item.id));
			setLastAction(`${item.id} cancelado`);
		},
	});

	// A mix of sides per status: two actions on one side, both sides and only the left one.
	const getActions = (item) => {
		if (item.status === 'pending') {
			return {
				rightActions: [
					{
						title: 'Iniciar',
						icon: 'arrow_circle_right',
						color: primary.main,
						onPress: () => {
							setStatus(item.id, 'started');
							setLastAction(`${item.id} iniciado`);
						},
					},
					cancel(item),
				],
			};
		}
		if (item.status === 'started') {
			return {
				leftActions: [cancel(item)],
				rightActions: [
					{
						title: 'Posicionar',
						icon: 'check_circle',
						color: success.main,
						onPress: () => {
							setStatus(item.id, 'positioned');
							setLastAction(`${item.id} posicionado`);
						},
					},
				],
			};
		}
		return {
			leftActions: [
				{
					title: 'Deshacer',
					icon: 'arrow_circle_left',
					color: warning.main,
					onPress: () => {
						setStatus(item.id, 'started');
						setLastAction(`${item.id} vuelto a iniciado`);
					},
				},
			],
		};
	};

	return (
		<Screen>
			{movements.map((item) => (
				<Card key={item.id} movement={item} {...getActions(item)} />
			))}
			<Hint>
				{lastAction
					? `Última acción: ${lastAction}`
					: 'Abrí una card y después otra: la primera se cierra'}
			</Hint>
		</Screen>
	);
};
