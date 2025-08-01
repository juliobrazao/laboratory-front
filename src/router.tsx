import { createBrowserRouter } from 'react-router';
import InitialPage from './pages/initial.page';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <InitialPage />,
  },
]);
