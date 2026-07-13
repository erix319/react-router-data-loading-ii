import React from 'react';
import {useRouteError} from 'react-router-dom';

const ErrorBoundary = () => {
	const err = useRouteError();
	return <div>Error! {err.message}</div>;
};

export default ErrorBoundary;
