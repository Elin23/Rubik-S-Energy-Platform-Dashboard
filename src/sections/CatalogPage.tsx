import React,{useEffect,useMemo,useState} from 'react';
import {Plus,Trash2,Edit3,Search,Download,BookOpen} from 'lucide-react';
import{usePlatform}from'../context/PlatformContext';
import{Empty,Overlay,Table}from'../components/ui/Primitives';

const K='rubiks-platform-general-device-catalog-v1';
type CatalogField='name'|'power'|'panel'|'battery'|'inverter'|'electrical';
type Entry={id:string;field:CatalogField;label:string;guidance?:string;urgent?:boolean};
const fields:{value:CatalogField;label:string}[]=[
 {value:'name',label:'اسم المنظومة'},
 {value:'power',label:'القدرة'},
 {value:'panel',label:'الألواح الشمسية'},
 {value:'battery',label:'البطاريات'},
 {value:'inverter',label:'الإنفرتر'},
 {value:'electrical',label:'الحماية والقواطع'}
];
const defaults:Entry[]=[
 ...['منظومة منزلية','منظومة تجارية','منظومة هجينة'].map((label,i)=>({id:`name-${i}`,field:'name' as CatalogField,label})),
 ...['3 kW','5 kW','6 kW','8 kW','10 kW'].map((label,i)=>({id:`power-${i}`,field:'power' as CatalogField,label})),
 ...['JA Solar 585W','LONGi 600W','Jinko Tiger Neo 580W'].map((label,i)=>({id:`panel-${i}`,field:'panel' as CatalogField,label})),
 ...['Dyness 5kWh','Dyness 10kWh','Pylontech US3000'].map((label,i)=>({id:`battery-${i}`,field:'battery' as CatalogField,label})),
 ...['Growatt SPF 6000','Deye 8kW Hybrid','Solis 6kW'].map((label,i)=>({id:`inverter-${i}`,field:'inverter' as CatalogField,label})),
 ...['قواطع DC/AC مع حماية SPD','لوحة حماية كهربائية متكاملة'].map((label,i)=>({id:`electrical-${i}`,field:'electrical' as CatalogField,label}))
];
export default function CatalogPage(){
 const {page}=usePlatform();
 const [items,setItems]=useState<Entry[]>(()=>{
  try{const raw=localStorage.getItem(K);return raw?JSON.parse(raw):defaults}catch{return defaults}
 });
 const [search,setSearch]=useState('');
 const [fieldFilter,setFieldFilter]=useState('all');
 const [editing,setEditing]=useState<Entry|null|undefined>(undefined);
 const [form,setForm]=useState<{field:CatalogField;label:string;guidance:string;urgent:boolean}>({field:'panel',label:'',guidance:'',urgent:false});
 const [deleting,setDeleting]=useState<Entry|null>(null);
 const [message,setMessage]=useState('');
 useEffect(()=>{localStorage.setItem(K,JSON.stringify(items))},[items]);
 const filtered=useMemo(()=>items.filter(item=>(fieldFilter==='all'||item.field===fieldFilter)&&item.label.includes(search.trim())),[items,fieldFilter,search]);
 const open=(entry?:Entry)=>{setEditing(entry||null);setForm(entry?{field:entry.field,label:entry.label,guidance:entry.guidance||'',urgent:!!entry.urgent}:{field:'panel',label:'',guidance:'',urgent:false});setMessage('')};
 const save=(e:React.FormEvent)=>{e.preventDefault();const label=form.label.trim();if(label.length<2){setMessage('يرجى إدخال اسم عنصر واضح.');return}
  if(items.some(item=>item.label.toLowerCase()===label.toLowerCase()&&item.field===form.field&&item.id!==editing?.id)){setMessage('هذا العنصر موجود مسبقًا في التصنيف نفسه.');return}
  if(editing)setItems(old=>old.map(item=>item.id===editing.id?{...item,...form,label}:item));
  else setItems(old=>[{id:'cat-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),...form,label},...old]);
  setEditing(undefined);setMessage('')};
 const exportJson=()=>{
  const blob=new Blob([JSON.stringify({catalog:items},null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='rubiks-platform-device-catalog.json';a.click();URL.revokeObjectURL(url);
 };
 if(page!=='catalog')return null;
 return <>
  <section className="surface list-surface">
   <div className="toolbar"><div className="search-box"><Search size={18}/><input aria-label="البحث" placeholder="ابحث عن جهاز أو قدرة..." value={search} onChange={e=>setSearch(e.target.value)}/></div>
    <div className="toolbar-filters"><label><select aria-label="التصنيف" value={fieldFilter} onChange={e=>setFieldFilter(e.target.value)}><option value="all">جميع التصنيفات</option>{fields.map(f=><option key={f.value} value={f.value}>{f.label}</option>)}</select></label>
     <button className="button primary" onClick={()=>open()}><Plus size={17}/>إضافة عنصر</button>
     <button className="button outline" onClick={exportJson}><Download size={17}/>تصدير JSON</button>
    </div>
   </div>
   <div style={{padding:'0 22px 18px',color:'#718394',fontSize:12,lineHeight:1.9}}>
    هذه قائمة خيارات الأجهزة العامة وإرشاداتها التي يستخدمها صاحب الحساب دون شركة. المعاينة تحفظ التعديلات في هذا المتصفح فقط، ولا تُحدّث تطبيق الهاتف تلقائيًا قبل ربط Backend.
   </div>
   <div className="desktop-table"><Table columns={['العنصر','التصنيف','الإرشاد الخاص بالجهاز','الإجراءات']}>
    {filtered.map(item=><tr key={item.id}><td><strong>{item.label}</strong></td><td>{fields.find(f=>f.value===item.field)?.label}</td><td>{item.guidance?<span className="table-secondary">{item.guidance.slice(0,95)}{item.guidance.length>95?'…':''}{item.urgent?' · يتطلب فنيًا':''}</span>:<small className="table-secondary">لم يُضاف إرشاد</small>}</td><td><div className="action-cluster"><button className="button subtle" onClick={()=>open(item)}><Edit3 size={15}/> تعديل</button><button className="button danger-outline" onClick={()=>setDeleting(item)}><Trash2 size={15}/> حذف</button></div></td></tr>)}
   </Table></div>
   <div className="mobile-records">{filtered.map(item=><div key={item.id} className="mobile-record"><strong>{item.label}</strong><p>{fields.find(f=>f.value===item.field)?.label}</p>{item.guidance?<small>{item.guidance}</small>:null}<div className="record-actions"><button onClick={()=>open(item)}>تعديل</button><button onClick={()=>setDeleting(item)}>حذف</button></div></div>)}</div>
   {!filtered.length?<Empty title="لا توجد عناصر مطابقة" description="غيّر الفلتر أو أضف عنصرًا جديدًا."/>:null}
   <div className="table-footer-label">{filtered.length} عنصر</div>
  </section>
  {editing!==undefined?<Overlay title={editing?'تعديل عنصر':'إضافة عنصر إلى القائمة'} onClose={()=>setEditing(undefined)} footer={<div style={{display:'flex',gap:10,width:'100%'}}><button type="submit" form="catalog-form" className="button primary">حفظ</button><button className="button outline" onClick={()=>setEditing(undefined)}>إلغاء</button></div>}>
   <form id="catalog-form" onSubmit={save} className="form-grid two">
    <label className="form-field"><span>التصنيف</span><select value={form.field} onChange={e=>setForm(f=>({...f,field:e.target.value as CatalogField}))}>{fields.map(f=><option key={f.value} value={f.value}>{f.label}</option>)}</select></label>
    <label className="form-field"><span>اسم العنصر</span><input value={form.label} onChange={e=>setForm(f=>({...f,label:e.target.value}))} required minLength={2} placeholder="اكتب اسم الجهاز أو الخيار"/></label>
    <label className="form-field" style={{gridColumn:'1/-1'}}><span>إرشاد الجهاز المرتبط (اختياري)</span><textarea rows={4} value={form.guidance} onChange={e=>setForm(f=>({...f,guidance:e.target.value}))} placeholder="معلومات آمنة عن الجهاز. تُراجع فنيًا قبل النشر."/></label>
    <label className="check-line" style={{gridColumn:'1/-1'}}><input type="checkbox" checked={form.urgent} onChange={e=>setForm(f=>({...f,urgent:e.target.checked}))}/> يتطلب التواصل مع فني مؤهل</label>
    {message?<p style={{color:'#a73b44',gridColumn:'1/-1'}}>{message}</p>:null}
   </form>
  </Overlay>:null}
  {deleting?<Overlay title="تأكيد حذف العنصر" description={`هل تريد حذف «${deleting.label}» من الكتالوج العام؟`} onClose={()=>setDeleting(null)} footer={<div style={{display:'flex',gap:10,width:'100%'}}><button className="button danger" onClick={()=>{setItems(old=>old.filter(x=>x.id!==deleting.id));setDeleting(null)}}>حذف العنصر</button><button className="button outline" onClick={()=>setDeleting(null)}>إلغاء</button></div>}><p>لن تتأثر بيانات العملاء المحفوظة حاليًا في معاينة الهاتف، لأن المزامنة لم تبدأ بعد.</p></Overlay>:null}
 </>;
}
