import React,{useState,useRef} from 'react';
import {ChevronLeft,ChevronRight} from 'lucide-react';
import {art,collections} from '../catalog';
import {useTranslation} from '../i18n';
export default function CollectionGallery({initial}){
 const {t}=useTranslation(),[index,setIndex]=useState(initial),touch=useRef(null);
 const [name,description]=collections[index];
 const move=step=>setIndex(i=>(i+step+collections.length)%collections.length);
 return <div className="collection-view" onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}}}>
 <div className="gallery-stage" onTouchStart={e=>{touch.current=e.touches[0].clientX;}} onTouchEnd={e=>{if(touch.current!==null){const delta=e.changedTouches[0].clientX-touch.current;if(Math.abs(delta)>40)move(delta<0?1:-1);touch.current=null;}}}>
 <button className="gallery-photo" aria-label={t('Next photo')} onClick={()=>move(1)}><img key={index} src={art('collection-'+(index+1))} alt={t(name)}/></button>
 <button className="gallery-prev" aria-label={t('Previous photo')} onClick={()=>move(-1)}><ChevronLeft/></button><button className="gallery-next" aria-label={t('Next collection')} onClick={()=>move(1)}><ChevronRight/></button></div>
 <div aria-live="polite"><small>{index+1} / {collections.length}</small><h3>{t(name)}</h3><p>{t(description)}</p></div></div>;
}
