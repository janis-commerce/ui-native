import React from 'react';
import {View, Text} from 'react-native';
import HomeTemplate from 'templates/HomeTemplate';
import {MenuProvider} from 'organisms/Menu';

export default {
	title: 'Components/HomeTemplate',
	argTypes: {
		loading: {
			control: {type: 'boolean'},
		},
	},
};

const defaultModules = [
	{id: 'picking', icon: 'picking', title: 'Picking', onPress: () => {}},
	{id: 'control', icon: 'auditory', title: 'Control', onPress: () => {}},
	{id: 'repack', icon: 'box', title: 'Repack', onPress: () => {}},
];

const modulesWithDisabled = [
	...defaultModules,
	{id: 'consolidation', icon: 'round', title: 'Consolidación', onPress: () => {}, disabled: true},
];

const ShiftChipMock = () => (
	<View style={{flexDirection: 'row', alignItems: 'center', marginTop: 10}}>
		<View
			style={{
				width: 8,
				height: 8,
				borderRadius: 4,
				backgroundColor: '#1DB779',
				marginRight: 6,
			}}
		/>
		<Text style={{fontSize: 13, color: '#2F2F2F'}}>Activo ▾</Text>
	</View>
);

const menuProps = {
	userInfo: {name: 'John Doe', email: 'john.doe@janiscommerce.com'},
	menuItems: [
		{id: 'notifications', icon: 'bell', title: 'Notificaciones', onPress: () => {}, badge: 9},
		{id: 'settings', icon: 'gear', title: 'Configuración', onPress: () => {}},
	],
	client: {name: 'Janis Commerce'},
	onLogout: () => {},
	logoutLabel: 'Cerrar sesión',
	versionLabel: 'Versión 2.8.0',
};

const HomeWithMenu = (props) => (
	<MenuProvider {...menuProps}>
		<HomeTemplate {...props} />
	</MenuProvider>
);

export const Complete = (props) => <HomeWithMenu {...props} />;

Complete.storyName = 'Complete (Picking)';
Complete.args = {
	userName: 'John Doe',
	greeting: 'Bienvenido,',
	appName: 'Picking',
	environment: 'beta',
	client: {name: 'Janis Commerce'},
	modules: defaultModules,
	sectionTitle: 'Seleccioná un módulo',
	headerExtra: <ShiftChipMock />,
	loading: false,
};

export const WithDisabledModules = (props) => <HomeWithMenu {...props} />;

WithDisabledModules.storyName = 'With Disabled Modules';
WithDisabledModules.args = {
	userName: 'John',
	greeting: 'Bienvenido,',
	appName: 'Picking',
	environment: 'qa',
	modules: modulesWithDisabled,
	sectionTitle: 'Seleccioná un módulo',
	loading: false,
};

const clientWithLogo = {
	name: 'Janis Commerce',
	logoUrl:
		'https://cdn.id.janis.in/client-images/5ec2d43b70cd6700077c3aa1/964e3f17-17fd-4fa1-856f-79c5345176ae.png',
	bgColor: '#FFFFFF',
};

const HomeWithClientMenu = (props) => (
	<MenuProvider {...menuProps} client={clientWithLogo}>
		<HomeTemplate {...props} />
	</MenuProvider>
);

export const WithClientLogo = (props) => <HomeWithClientMenu {...props} />;

WithClientLogo.storyName = 'With Client Logo';
WithClientLogo.args = {
	userName: 'John',
	greeting: 'Bienvenido,',
	appName: 'Inventory',
	environment: 'qa',
	client: clientWithLogo,
	modules: modulesWithDisabled,
	sectionTitle: 'Seleccioná un módulo',
	loading: false,
};

export const LoadingState = (props) => <HomeWithMenu {...props} />;

LoadingState.storyName = 'Loading State';
LoadingState.args = {
	userName: 'John Doe',
	greeting: 'Bienvenido,',
	modules: defaultModules,
	sectionTitle: 'Seleccioná un módulo',
	loading: true,
};

export const Minimal = (props) => <HomeWithMenu {...props} />;

Minimal.storyName = 'Minimal (No extras)';
Minimal.args = {
	userName: 'Jane',
	greeting: 'Bienvenida,',
	modules: [
		{id: 'delivery', icon: 'shipping_big_truck', title: 'Delivery', onPress: () => {}},
		{id: 'pickup', icon: 'store', title: 'Pickup', onPress: () => {}},
		{id: 'dispatch', icon: 'box', title: 'Despacho', onPress: () => {}},
	],
	sectionTitle: 'Seleccioná un módulo',
	loading: false,
};

export const WMSExample = (props) => <HomeWithMenu {...props} />;

WMSExample.storyName = 'WMS Example';
WMSExample.args = {
	userName: 'John',
	greeting: 'Bienvenido,',
	appName: 'WMS',
	environment: 'qa',
	client: {name: 'Janis Commerce'},
	modules: [
		{id: 'reception', icon: 'box_arrow_right', title: 'Ingreso de mercaderías', onPress: () => {}},
		{
			id: 'collection',
			icon: 'warehouse_origen',
			title: 'Recolección de pedidos',
			onPress: () => {},
		},
		{
			id: 'order-movement',
			icon: 'control_ingreso',
			title: 'Movimiento de pedidos',
			onPress: () => {},
		},
		{
			id: 'sku-movement',
			icon: 'catalogue',
			title: 'Movimiento de SKUs',
			onPress: () => {},
			disabled: true,
		},
	],
	sectionTitle: 'Seleccioná un módulo',
	loading: false,
};
