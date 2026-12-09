import React from 'react';
import {Link} from 'react-router-dom';
import {SERVICES} from '../constants';
import {ARTICLES,BLOG_ARTICLES} from '../knowledge-data.js';
import {getPageSeo} from '../seo-meta.js';
import {ENGEUM_PATH,ENGEUM_TITLE,ENGEUM_DESCRIPTION} from '../engeum-contact.js';
import {SITE_URL} from '../site-config.js';
import EnhancedSEO from '../components/EnhancedSEO';
import {buildGraph,createWebPageSchema,createBreadcrumbSchema,createItemListSchema} from '../utils/seo-schemas';
export default function DirectoryPage({kind}:{kind:'services'|'articles'|'blog'}) {
 const service=kind==='services';const blog=kind==='blog';const seo=getPageSeo(blog?'/blog':service?'/servicos':'/guias');
 const items=blog?BLOG_ARTICLES.map(a=>({name:a.title,url:'/blog/'+a.slug,description:a.description})):service?[...SERVICES.map(s=>({name:s.title,url:'/servicos/'+s.id,description:s.description[0]})),{name:ENGEUM_TITLE,url:ENGEUM_PATH,description:ENGEUM_DESCRIPTION}]:ARTICLES.map(a=>({name:a.title,url:'/guias/'+a.slug,description:a.description}));
 return <><EnhancedSEO {...seo} graph={buildGraph([createWebPageSchema(seo),createBreadcrumbSchema(seo.canonical,[{name:'Início',url:SITE_URL+'/'},{name:blog?'Blog':service?'Serviços':'Guias',url:seo.canonical}]),createItemListSchema(seo.canonical+'#lista',seo.title,items.map(i=>({...i,url:SITE_URL+i.url})))])}/><div className="wrap breadcrumb"><Link to="/">Início</Link> / {blog?'Blog':service?'Serviços':'Guias'}</div><section className="section"><div className="wrap"><span className="eyebrow">Acquatec • Curitiba e região</span><h1>{blog?'Blog Acquatec: calhas e telhados em Curitiba':service?'Serviços para cuidar da sua cobertura':'Guias sobre telhados e calhas'}</h1><p className="reading">{blog?'Artigos práticos sobre calhas e telhados em Curitiba: sinais de problema, comparação de materiais e como pedir uma avaliação. Conteúdo informativo com referências: não substitui inspeção ou projeto do imóvel.':service?'Escolha o serviço para entender aplicações, o que deve ser avaliado e quais informações levar ao orçamento. Atendimento e escopo dependem da avaliação do imóvel.':'Respostas práticas para entender a cobertura, comparar soluções e preparar sua conversa com a Acquatec. Conteúdo informativo com referências: não substitui inspeção ou projeto do imóvel.'}</p><div className="knowledge-grid">{items.map(i=><article className="knowledge-card" key={i.url}><h2><Link to={i.url}>{i.name}</Link></h2><p>{i.description}</p><Link to={i.url}>Ler {blog?'o artigo':service?'sobre o serviço':'o guia'} ↗</Link></article>)}</div><p><Link to={blog?'/guias':service?'/guias':'/servicos'}>{blog?'Consultar guias técnicos':service?'Consultar guias técnicos':'Conhecer todos os serviços'}</Link></p></div></section></>;
}
