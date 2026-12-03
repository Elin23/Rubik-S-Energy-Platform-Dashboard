import React from 'react';
import{usePlatformController}from'./hooks/usePlatformController';
import{PlatformProvider}from'./context/PlatformContext';
import LoginPage from './pages/LoginPage';
import PlatformShell from './components/layout/PlatformShell';
export default function App(){const controller=usePlatformController();return <PlatformProvider value={controller}>{controller.me?<PlatformShell/>:<LoginPage/>}</PlatformProvider>}
