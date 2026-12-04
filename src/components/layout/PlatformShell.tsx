import React from 'react';
import {usePlatform} from '../../context/PlatformContext';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import PageHeading from './PageHeading';
import OverviewPage from '../../sections/OverviewPage';
import CompaniesPage from '../../sections/CompaniesPage';
import ConversionsPage from '../../sections/ConversionsPage';
import GuidesPage from '../../sections/GuidesPage';
import CatalogPage from '../../sections/CatalogPage';
import SupportPage from '../../sections/SupportPage';
import SettingsPage from '../../sections/SettingsPage';
import PlatformDialogs from '../dialogs/PlatformDialogs';

export default function PlatformShell(){
 const {collapsed}=usePlatform();
 return <div className={'app-shell '+(collapsed?'collapsed':'')} dir="rtl">
  <Sidebar/>
  <div className="workspace">
   <Topbar/>
   <main className="main-content">
    <PageHeading/>
    <OverviewPage/>
    <CompaniesPage/>
    <ConversionsPage/>
    <GuidesPage/>
    <CatalogPage/>
    <SupportPage/>
    <SettingsPage/>
    <footer className="page-footer">Rubik’S Energy · Platform Dashboard · تجربة واجهات محلية فقط</footer>
   </main>
  </div>
  <PlatformDialogs/>
 </div>;
}
