import React from 'react';
import{Menu,ChevronLeft}from'lucide-react';

import{IconButton}from'../../components/ui/Primitives';
import{titles}from'../../config/platform';
import{usePlatform}from'../../context/PlatformContext';

export default function Topbar(){
 const {page,setDrawer}=usePlatform();
 return <><header className="topbar"><div className="topbar-leading"><IconButton icon={Menu} label="فتح القائمة" className="tablet-menu" onClick={()=>setDrawer(true)}/><div className="breadcrumb"><span>Rubik’S Energy</span><ChevronLeft size={14}/><b>{titles[page].title}</b></div></div><div className="topbar-actions"><span className="preview-chip"><span className="live-dot"/> وضع المعاينة</span><span className="avatar top-avatar">ر</span></div></header></>;
}
