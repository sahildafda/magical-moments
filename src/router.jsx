import { createBrowserRouter } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LovePage from './pages/LovePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/:coupleId',
    element: <LovePage />,
  },
]);
