import React from 'react';
import{X,Plus,CheckCircle2,AlertTriangle}from'lucide-react';

import{IconButton}from'../../components/ui/Primitives';
import{titles}from'../../config/platform';
import{usePlatform}from'../../context/PlatformContext';

export default function PageHeading(){
 const {page,companies,guides,notice,setNotice,error,setError,success,openCompany,openGuide}=usePlatform();
 return <>  <div className="page-heading"><div><div className="section-kicker">إدارة المنصة</div><h1>{titles[page].title}</h1><p>{titles[page].subtitle}</p></div>{page==='companies'&&<button className="button primary" onClick={()=>openCompany()}><Plus size={18}/> إضافة شركة</button>}{page==='guides'&&<button className="button primary" onClick={()=>openGuide()}><Plus size={18}/> إضافة إرشاد</button>}</div>
  {notice&&<div className="feedback success" role="status"><CheckCircle2 size={18}/>{notice}<IconButton icon={X} label="إخفاء" onClick={()=>setNotice('')}/></div>}{error&&<div className="feedback error" role="alert"><AlertTriangle size={18}/>{error}<IconButton icon={X} label="إخفاء" onClick={()=>setError('')}/></div>}</>;
}
