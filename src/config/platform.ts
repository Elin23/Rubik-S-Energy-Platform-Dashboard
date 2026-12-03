import {LayoutDashboard,Building2,BookOpen,LifeBuoy,Settings,ArrowLeftRight} from 'lucide-react';
import type {Page,Icon} from '../types/platform';
export const categories=['أساسيات الطاقة الشمسية','العناية والتنظيف الآمن','البطاريات والإنفرترات','السلامة والتحذيرات','ترشيد الاستهلاك','الصيانة الدورية'];
export const navGroups:{title:string;items:{id:Page;label:string;icon:Icon}[]}[]=[
 {title:'الرئيسية',items:[{id:'overview',label:'نظرة عامة',icon:LayoutDashboard}]},
 {title:'إدارة المنصة',items:[{id:'companies',label:'الشركات واشتراكاتها',icon:Building2},{id:'conversions',label:'التواصل ثم الانضمام',icon:ArrowLeftRight}]},
 {title:'المحتوى والخدمات',items:[{id:'guides',label:'الإرشادات العامة',icon:BookOpen},{id:'support',label:'الدعم التقني',icon:LifeBuoy}]},
 {title:'النظام',items:[{id:'settings',label:'إعدادات المنصة',icon:Settings}]}
];
export const titles:Record<Page,{title:string;subtitle:string}>={
 overview:{title:'نظرة عامة',subtitle:'متابعة المنصة والشركات والأنشطة التي تحتاج اهتمامك'},
 companies:{title:'إدارة الشركات',subtitle:'إنشاء الشركات، مراجعة تفاصيلها، والتحكم بحالتها'},
 conversions:{title:'التواصل ثم الانضمام',subtitle:'العملاء الذين فتحوا قناة تواصل مع شركة قبل قبول عضويتهم فيها'},
 guides:{title:'الإرشادات العامة',subtitle:'محتوى توعوي موحّد يصل إلى جميع مستخدمي التطبيق'},
 support:{title:'الدعم التقني',subtitle:'متابعة طلبات مستخدمي التطبيق والشركات والرد عليها'},
 settings:{title:'إعدادات المنصة',subtitle:'بيانات التواصل والهوية العامة لمنصة Rubik’S Energy'}
};
export const initialCompany={name:'',city:'دمشق',phone:'',ownerName:'',ownerPhone:'',description:''};
export const initialGuide={title:'',category:categories[0],summary:'',body:'',sourceUrl:'',published:false};
export const formatNumber=(value:number|string|undefined)=>new Intl.NumberFormat('en-US').format(Number(value||0));
export const diffDays=(a:string,b:string)=>Math.max(0,Math.round((new Date(b).getTime()-new Date(a).getTime())/86400000));
