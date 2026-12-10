import React from 'react';
import ClientAvatar from 'molecules/ClientAvatar';

export default {
	title: 'Components/ClientAvatar',
};

const logoUrl =
	'https://cdn.id.janis.in/client-images/5ec2d43b70cd6700077c3aa1/964e3f17-17fd-4fa1-856f-79c5345176ae.png';

export const WithLogo = (props) => <ClientAvatar {...props} />;

WithLogo.storyName = 'with logo';
WithLogo.args = {
	client: {name: 'Janis Commerce', logoUrl, bgColor: '#FFFFFF'},
	size: 36,
};

export const WithoutColor = (props) => <ClientAvatar {...props} />;

WithoutColor.storyName = 'without client color';
WithoutColor.args = {
	client: {name: 'Janis Commerce', logoUrl},
	size: 36,
};

export const WithoutLogo = (props) => <ClientAvatar {...props} />;

WithoutLogo.storyName = 'without logo';
WithoutLogo.args = {
	client: {name: 'Janis Commerce'},
	size: 36,
};
