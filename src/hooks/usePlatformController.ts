import React,{useEffect,useMemo,useState} from 'react';
import{request,selectDemoUser,resetDemo}from'../api';
import{initialCompany,initialGuide}from'../config/platform';
import type {Page,Company,Guide,Ticket,ModalState} from '../types/platform';

export function usePlatformController(){
 const[me,setMe]=useState<any>();const[loading,setLoading]=useState(true);const[login,setLogin]=useState({phone:'',password:''});const[passwordVisible,setPasswordVisible]=useState(false);
 const[page,setPage]=useState<Page>('overview');const[drawer,setDrawer]=useState(false);const[collapsed,setCollapsed]=useState(false);
 const[modal,setModal]=useState<ModalState>(null);const[companyDetail,setCompanyDetail]=useState<string|null>(null);const[detailTab,setDetailTab]=useState<'overview'|'activity'>('overview');
 const[summary,setSummary]=useState<any>({});const[companies,setCompanies]=useState<Company[]>([]);const[conversions,setConversions]=useState<any[]>([]);const[guides,setGuides]=useState<Guide[]>([]);const[tickets,setTickets]=useState<Ticket[]>([]);const[ownerPhone,setOwnerPhone]=useState('');
 const[companyForm,setCompanyForm]=useState(initialCompany);const[guideForm,setGuideForm]=useState(initialGuide);const[ticketReply,setTicketReply]=useState('');const[ticketStatus,setTicketStatus]=useState('open');
 const[query,setQuery]=useState('');const[city,setCity]=useState('الكل');const[statusFilter,setStatusFilter]=useState('الكل');const[pageNum,setPageNum]=useState(1);
 const[guideQuery,setGuideQuery]=useState('');const[guideFilter,setGuideFilter]=useState('الكل');const[ticketQuery,setTicketQuery]=useState('');const[ticketFilter,setTicketFilter]=useState('الكل');
 const[notice,setNotice]=useState('');const[error,setError]=useState('');const[busy,setBusy]=useState(false);
 async function refreshSession(){try{const result=await request('/auth/me');setMe(result.user?.role==='platform_owner'?result.user:null)}catch{setMe(null)}finally{setLoading(false)}}
 async function load(){try{const [a,b,c,d,e,f]=await Promise.all([request('/platform/summary'),request('/platform/companies'),request('/platform/conversions'),request('/platform/guides'),request('/platform/support'),request('/platform/settings')]);setSummary(a.summary);setCompanies(b.companies||[]);setConversions(c.conversions||[]);setGuides(d.guides||[]);setTickets(e.tickets||[]);setOwnerPhone(f.settings?.owner_whatsapp||'')}catch(e:any){setError(e.message||'تعذر تحميل بيانات المعاينة')}}
 useEffect(()=>{void refreshSession()},[]);
 useEffect(()=>{if(me)void load()},[me]);
 useEffect(()=>{setQuery('');setCity('الكل');setStatusFilter('الكل');setPageNum(1);if(page!=='companies')setCompanyDetail(null);setDrawer(false);window.scrollTo({top:0,behavior:'instant'})},[page]);
 useEffect(()=>{setPageNum(1)},[query,city,statusFilter]);
 function success(message:string){setNotice(message);setError('');window.setTimeout(()=>setNotice(s=>s===message?'':s),4500)}
 async function attempt(fn:()=>Promise<void>){setBusy(true);setError('');try{await fn()}catch(e:any){setError(e?.message||'تعذر تنفيذ العملية')}finally{setBusy(false)}}
 const selectedCompany=companies.find(c=>c.id===companyDetail);
 const filteredCompanies=useMemo(()=>companies.filter(c=>[c.name,c.ownerName,c.phone,c.ownerPhone].join(' ').toLowerCase().includes(query.trim().toLowerCase())&&(city==='الكل'||c.city===city)&&(statusFilter==='الكل'||c.status===statusFilter)),[companies,query,city,statusFilter]);
 const visibleCompanies=filteredCompanies.slice((pageNum-1)*7,pageNum*7);
 const filteredGuides=guides.filter(g=>[g.title,g.summary,g.category].join(' ').includes(guideQuery)&&(guideFilter==='الكل'||(guideFilter==='published'?g.published:!g.published)));
 const filteredTickets=tickets.filter(t=>[t.subject,t.sender_name,t.company_name].join(' ').includes(ticketQuery)&&(ticketFilter==='الكل'||t.status===ticketFilter));
 function openCompany(id?:string){const c=companies.find(x=>x.id===id);setCompanyForm(c?{name:c.name,city:c.city,phone:c.phone,ownerName:c.ownerName,ownerPhone:c.ownerPhone,description:c.description||''}:initialCompany);setModal({kind:'company',id})}
 function openGuide(id?:string){const g=guides.find(x=>x.id===id);setGuideForm(g?{title:g.title,category:g.category,summary:g.summary,body:g.body,sourceUrl:g.source_url||'',published:g.published}:initialGuide);setModal({kind:'guide',id})}
 async function saveCompany(e:React.FormEvent){e.preventDefault();await attempt(async()=>{if(modal?.kind!=='company')return;if(!/^\+?[0-9\s()-]{8,20}$/.test(companyForm.phone)||!/^\+?[0-9\s()-]{8,20}$/.test(companyForm.ownerPhone))throw Error('تأكدي من صحة رقم الشركة ورقم المالك');if(modal.id)await request(`/platform/companies/${modal.id}`,'PATCH',companyForm);else await request('/platform/companies','POST',companyForm);await load();setModal(null);success(modal.id?'تم تحديث بيانات الشركة.':'تمت إضافة الشركة إلى المعاينة بحالة انتظار التفعيل.')})}
 async function updateCompanyStatus(){if(modal?.kind!=='company-status')return;const {id,status}=modal;await attempt(async()=>{await request(`/platform/companies/${id}/status`,'PATCH',{status});await load();setModal(null);success(status==='active'?'تم تفعيل الشركة.':'تم تعليق الشركة مؤقتًا.')})}
 async function saveGuide(e:React.FormEvent){e.preventDefault();await attempt(async()=>{if(modal?.kind!=='guide')return;if(modal.id)await request(`/platform/guides/${modal.id}`,'PATCH',guideForm);else await request('/platform/guides','POST',guideForm);await load();setModal(null);success(modal.id?'تم تحديث الإرشاد.':'تم إنشاء الإرشاد.')})}
 async function removeGuide(){if(modal?.kind!=='guide-delete')return;const id=modal.id;await attempt(async()=>{await request(`/platform/guides/${id}`,'DELETE');await load();setModal(null);success('تم حذف الإرشاد من بيانات المعاينة.')})}
 async function saveTicket(e:React.FormEvent){e.preventDefault();if(modal?.kind!=='ticket')return;const id=modal.id;await attempt(async()=>{await request(`/platform/support/${id}`,'PATCH',{status:ticketStatus,response:ticketReply});await load();setModal(null);success('تم تحديث التذكرة.')})}
 async function savePhone(e:React.FormEvent){e.preventDefault();await attempt(async()=>{await request('/platform/settings/owner-whatsapp','PUT',{phone:ownerPhone});success('تم حفظ رقم واتساب مالكة المنصة في المعاينة.')})}
 async function logout(){await attempt(async()=>{await request('/auth/logout','POST');setMe(null);setModal(null);setPage('overview');setCompanyDetail(null)})}
 async function reset(){await attempt(async()=>{await resetDemo();setModal(null);setMe(null);setPage('overview');setCompanyDetail(null);success('تمت إعادة البيانات الافتراضية.')})}
 async function signIn(e:React.FormEvent){e.preventDefault();await attempt(async()=>{await request('/auth/login','POST',login);await refreshSession()})}
 return {me,setMe,loading,login,setLogin,passwordVisible,setPasswordVisible,page,setPage,drawer,setDrawer,collapsed,setCollapsed,modal,setModal,companyDetail,setCompanyDetail,detailTab,setDetailTab,summary,companies,conversions,guides,tickets,ownerPhone,setOwnerPhone,companyForm,setCompanyForm,guideForm,setGuideForm,ticketReply,setTicketReply,ticketStatus,setTicketStatus,query,setQuery,city,setCity,statusFilter,setStatusFilter,pageNum,setPageNum,guideQuery,setGuideQuery,guideFilter,setGuideFilter,ticketQuery,setTicketQuery,ticketFilter,setTicketFilter,notice,setNotice,error,setError,busy,refreshSession,load,success,attempt,selectedCompany,filteredCompanies,visibleCompanies,filteredGuides,filteredTickets,openCompany,openGuide,saveCompany,updateCompanyStatus,saveGuide,removeGuide,saveTicket,savePhone,logout,reset,signIn};
}
