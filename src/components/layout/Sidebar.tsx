import React from 'react';
import{LogOut,X,PanelRightClose}from'lucide-react';

import logo from '../../assets/rubiks-logo.jpg';
import{IconButton}from'../../components/ui/Primitives';
import{navGroups}from'../../config/platform';
import{usePlatform}from'../../context/PlatformContext';

export default function Sidebar(){
 const {me,page,setPage,drawer,setDrawer,setCollapsed,setModal,logout}=usePlatform();
 return <>  {drawer&&<div className="mobile-scrim" onClick={()=>setDrawer(false)}/>}
  <aside className={'sidebar '+(drawer?'open':'')}><div className="sidebar-top"><div className="sidebar-brand"><img src={logo} alt="شعار Rubik’S Energy"/><div><strong>Rubik’S Energy</strong><small>إدارة المنصة</small></div></div><IconButton icon={X} label="إغلاق القائمة" onClick={()=>setDrawer(false)} className="mobile-only"/></div>
   <nav className="sidebar-nav" aria-label="تنقل إدارة المنصة">{navGroups.map(group=><div className="nav-group" key={group.title}><span className="nav-group-title">{group.title}</span>{group.items.map(item=><button type="button" title={item.label} aria-current={page===item.id?'page':undefined} className={'nav-link '+(page===item.id?'active':'')} key={item.id} onClick={()=>setPage(item.id)}><item.icon size={19} strokeWidth={1.8}/><span>{item.label}</span></button>)}</div>)}</nav>
   <div className="sidebar-bottom"><div className="session-chip"><span className="avatar">ر</span><div><strong>{me.name}</strong><small>مالك المنصة</small></div></div><button className="nav-link signout" type="button" onClick={()=>setModal({kind:'logout'})}><LogOut size={18}/><span>تسجيل الخروج</span></button><button type="button" className="sidebar-collapse" onClick={()=>setCollapsed(v=>!v)}><PanelRightClose size={18}/><span>طي القائمة</span></button></div>
  </aside></>;
}
