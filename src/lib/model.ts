export type Layout='cover'|'overlay'|'frame';
export type Fit='cover'|'contain'|'custom';
export type Sizes={brand:number;category:number;title:number};
export type Category={id:string;name:string;background:string;accent:string;text:string;opacity:number;cover:Sizes;extra:Sizes;asset?:string};
export type Project={id:string;name:string;font:string;categories:Category[]};
export const WIDTH=1920,HEIGHT=1080;
export const category=():Category=>({id:crypto.randomUUID(),name:'Общее',background:'#142326',accent:'#76b5a5',text:'#f4e6d0',opacity:.9,cover:{brand:68,category:40,title:114},extra:{brand:42,category:36,title:48}});
export const project=():Project=>({id:crypto.randomUUID(),name:'Мой проект',font:'Arial',categories:[category()]});
export function placement(w:number,h:number,bw:number,bh:number,fit:Fit,scale=1){const s=(fit==='cover'?Math.max(bw/w,bh/h):Math.min(bw/w,bh/h))*(fit==='custom'?scale:1);return {width:w*s,height:h*s};}
export function filename(s:string){return s.trim().replace(/[\\/:*?"<>|]/g,'-').replace(/[. ]+$/g,'').slice(0,100)||'design';}
