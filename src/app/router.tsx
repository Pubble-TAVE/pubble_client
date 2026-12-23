import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '@/app/layouts/RootLayout';
import LoginPage from '@/pages/LoginPage';
import HomePage from '@/pages/HomePage';
import TestPage from '@/pages/TestPage';
import NotFoundPage from '@/pages/NotFoundPage';

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    path: '/',
    element: <RootLayout />,
    children: [{ index: true, element: <HomePage /> }],
  },
  { path: '/test', element: <TestPage /> },
  { path: '*', element: <NotFoundPage /> },
]);
