import type React from 'react';
export type Page='overview'|'companies'|'conversions'|'guides'|'catalog'|'support'|'settings';
export type Icon=React.ComponentType<{size?:number;strokeWidth?:number;className?:string}>;
export type Company={id:string;name:string;city:string;phone:string;whatsapp?:string;description:string;status:string;ownerName:string;ownerPhone:string;customers?:number;attempts?:number};
export type Guide={id:string;title:string;category:string;summary:string;body:string;source_url?:string;published:boolean;updated_at:string};
export type Ticket={id:string;subject:string;body:string;status:string;source:string;sender_name?:string;company_name?:string;created_at:string;response?:string};
export type ModalState={kind:'company';id?:string}|{kind:'company-status';id:string;status:string}|{kind:'guide';id?:string}|{kind:'guide-delete';id:string}|{kind:'ticket';id:string}|{kind:'logout'}|{kind:'reset'}|null;
