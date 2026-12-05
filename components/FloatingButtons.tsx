import React,{useState,useEffect,useRef} from 'react';
import {CONTACT} from '../site-config.js';
import ShareControl from './ShareControl';
export default function FloatingButtons(){
 const [showTop,setShowTop]=useState(false);const [atFooter,setAtFooter]=useState(false);const bar=useRef<HTMLElement>(null);
 useEffect(()=>{const update=()=>setShowTop(window.scrollY>300);update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update);},[]);
 useEffect(()=>{const footer=document.querySelector('.site-footer');if(!footer)return;const observer=new IntersectionObserver(([entry])=>setAtFooter(entry.isIntersecting));observer.observe(footer);return()=>observer.disconnect();},[]);
 useEffect(()=>{const measure=()=>document.documentElement.style.setProperty('--contact-dock-height',(bar.current?.getBoundingClientRect().height||0)+'px');const observer=new ResizeObserver(measure);if(bar.current)observer.observe(bar.current);measure();return()=>observer.disconnect();},[]);
 return <><ShareControl atFooter={atFooter}/><nav ref={bar} className={'floating-actions'+(atFooter?' dock-at-footer':'')} aria-label="Contatos rápidos">{showTop&&<a href="#topo" className="btn btn-light dock-top" aria-label="Voltar ao topo">↑</a>}<a href={CONTACT.whatsappUrl} className="btn btn-wa" aria-label="WhatsApp: atendimento Acquatec">WhatsApp<span>Acquatec</span></a><a href="https://wa.me/5541996646761?text=Ol%C3%A1!%20Vi%20o%20an%C3%BAncio%20da%20Engeum%20Engenharia%20pela%20Suprema%20M%C3%ADdia%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento." className="btn btn-light" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp para orçamento com a Engeum Engenharia">WhatsApp<span>Engeum</span></a></nav></>
}
