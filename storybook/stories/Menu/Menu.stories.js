import React from 'react';
import {View, Text} from 'react-native';
import Menu from 'organisms/Menu';

export default {
	title: 'Components/Menu',
	argTypes: {
		loading: {
			control: {type: 'boolean'},
		},
	},
};

const defaultUserInfo = {
	name: 'John Doe',
	email: 'john.doe@janiscommerce.com',
	avatarPlaceholder: 'JD',
};

const defaultMenuItems = [
	{id: 'notifications', icon: 'bell', title: 'Notificaciones', onPress: () => {}, badge: 9},
	{id: 'settings', icon: 'gear', title: 'Configuración', onPress: () => {}},
];

const defaultClient = {name: 'Janis Commerce'};

const Container = ({children}) => (
	<View style={{flex: 1, width: 300, backgroundColor: '#fff'}}>{children}</View>
);

export const Default = (props) => (
	<Container>
		<Menu {...props} />
	</Container>
);

Default.storyName = 'Default';
Default.args = {
	userInfo: defaultUserInfo,
	menuItems: defaultMenuItems,
	client: defaultClient,
	onLogout: () => {},
	logoutLabel: 'Cerrar sesión',
	versionLabel: 'Versión 1.120.2.0',
	loading: false,
};

export const Loading = (props) => (
	<Container>
		<Menu {...props} />
	</Container>
);

Loading.storyName = 'Loading State';
Loading.args = {
	userInfo: defaultUserInfo,
	menuItems: defaultMenuItems,
	client: defaultClient,
	onLogout: () => {},
	logoutLabel: 'Cerrar sesión',
	versionLabel: 'Versión 1.120.2.0',
	loading: true,
};

export const WithHeaderExtra = (props) => (
	<Container>
		<Menu
			{...props}
			headerExtra={
				<View style={{paddingVertical: 8}}>
					<Text style={{color: '#2979FF', fontSize: 14}}>Contenido extra de la app</Text>
				</View>
			}
		/>
	</Container>
);

WithHeaderExtra.storyName = 'With Header Extra';
WithHeaderExtra.args = {
	userInfo: defaultUserInfo,
	menuItems: defaultMenuItems,
	onLogout: () => {},
	logoutLabel: 'Cerrar sesión',
	versionLabel: 'Versión 1.120.2.0',
	loading: false,
};

export const MinimalItems = (props) => (
	<Container>
		<Menu {...props} />
	</Container>
);

MinimalItems.storyName = 'Minimal Items';
MinimalItems.args = {
	userInfo: defaultUserInfo,
	menuItems: [
		{id: 'notifications', icon: 'bell', title: 'Notificaciones', onPress: () => {}},
		{id: 'settings', icon: 'gear', title: 'Configuración', onPress: () => {}},
	],
	onLogout: () => {},
	logoutLabel: 'Cerrar sesión',
	versionLabel: 'Versión 2.0.0',
	loading: false,
};

export const WithClientLogo = (props) => (
	<Container>
		<Menu {...props} />
	</Container>
);

WithClientLogo.storyName = 'With Client Logo';
WithClientLogo.args = {
	userInfo: defaultUserInfo,
	menuItems: defaultMenuItems,
	client: {
		name: 'Janis Commerce',
		logoUrl:
			'https://cdn.id.janis.in/client-images/5ec2d43b70cd6700077c3aa1/964e3f17-17fd-4fa1-856f-79c5345176ae.png',
		bgColor: '#FFFFFF',
	},
	onLogout: () => {},
	logoutLabel: 'Cerrar sesión',
	versionLabel: 'Versión 1.120.2.0',
	loading: false,
};
