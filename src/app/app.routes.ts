import { Route } from 'react-router-dom';
import HandlerComponent from '../network/handler';

export const appRoutes = [
  { path: 'handler', element: <HandlerComponent /> },
  { path: '', element: <Navigate to="handler" replace /> },
];