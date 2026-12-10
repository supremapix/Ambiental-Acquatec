import React from 'react';
import {Link} from 'react-router-dom';
import {ENGEUM_PATH, ENGEUM_TITLE, ENGEUM_DESCRIPTION, ENGEUM_WHATSAPP} from '../engeum-contact.js';
import {getPageSeo} from '../seo-meta.js';
import {SITE_URL} from '../site-config.js';
import EnhancedSEO from './EnhancedSEO';
import {buildGraph,createWebPageSchema,createBreadcrumbSchema} from '../utils/seo-schemas';

const services = ['Cobertura em Steel Frame','Estrutura metálica para telhado','Telhado em Steel Frame','Telhado embutido','Telhado com telha sanduíche','Cobertura termoacústica','Cobertura com isolamento térmico','Construção de áticos e sótãos','Reforma de telhados','Substituição de coberturas','Estrutura leve para cobertura','Coberturas comerciais','Coberturas residenciais','Rufos e calhas','Cobertura para ampliação de imóveis'];
export default function EngeumCoverage({dedicated=false}:{dedicated?:boolean}){return <section id="coberturas-engeum" className="section engeum-coverage" aria-labelledby="engeum-heading"><div className="wrap"><span className="eyebrow">Atendimento exclusivo Engeum Engenharia</span><h2 id="engeum-heading">Coberturas e telhados: conheça as opções para seu projeto.</h2><p>Coberturas em Steel Frame, telhado embutido, telha sanduíche, isolamento termoacústico e reforma de telhados. Os 15 serviços abaixo são atendidos diretamente pela Engeum; os canais habituais da Acquatec continuam disponíveis para os demais atendimentos.</p><ul className="engeum-services">{services.map(service=><li key={service}>{service}</li>)}</ul><p>Para avaliar a solução, informe a cidade, o tipo de imóvel, as medidas aproximadas e envie fotos feitas de um local seguro. Viabilidade, materiais, necessidade de projeto, prazo e orçamento devem ser confirmados com a Engeum.</p><div className="engeum-contact">{dedicated && <a className="btn btn-wa" href={ENGEUM_WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp da Engeum (41) 99664-6761</a>}<a className="btn btn-light" href="mailto:contato@engeumengenharia.com.br">contato@engeumengenharia.com.br</a></div>{!dedicated && <p><Link to={ENGEUM_PATH}>Ver os serviços da Engeum e como pedir orçamento →</Link></p>}<p data-engeum-duvidas>Dúvidas sobre a cobertura? <a href="https://engeumengenharia.com.br/" target="_blank" rel="noopener noreferrer" style={{textDecoration:"underline"}}>Site oficial da Engeum</a>.</p></div></section>}

export function EngeumServicesPage() {
  const seo=getPageSeo(ENGEUM_PATH);
  return <>
    <EnhancedSEO {...seo} graph={buildGraph([createWebPageSchema(seo),createBreadcrumbSchema(seo.canonical,[
      {name:'Início',url:SITE_URL+'/'}, {name:'Serviços',url:SITE_URL+'/servicos'},
      {name:'Coberturas da Engeum',url:seo.canonical}
    ])])} />
    <nav className="wrap breadcrumb" aria-label="Caminho desta página"><Link to="/">Início</Link> / <Link to="/servicos">Serviços</Link> / Coberturas da Engeum</nav>
    <section className="local-hero">
      <div className="wrap reading">
        <span className="eyebrow">Atendimento direto da Engeum Engenharia</span>
        <h1>{ENGEUM_TITLE}</h1>
        <p>{ENGEUM_DESCRIPTION}</p>
        <a className="btn btn-wa" href={ENGEUM_WHATSAPP} target="_blank" rel="noopener noreferrer">Pedir orçamento à Engeum pelo WhatsApp</a>
      </div>
    </section>
    <EngeumCoverage dedicated />
    <section className="section soft">
      <div className="wrap reading">
        <h2>O que conferir antes de pedir o orçamento</h2>
        <ol className="list-disc pl-6 space-y-3">
          <li><strong>Cobertura nova ou ampliação:</strong> informe o uso do espaço, a área aproximada e se o telhado novo vai encontrar uma parede ou cobertura existente.</li>
          <li><strong>Reforma ou substituição:</strong> diga onde surgem as infiltrações, quando aparecem e se o imóvel precisa continuar em uso durante a obra.</li>
          <li><strong>Conforto térmico e acústico:</strong> explique como o espaço é usado e qual problema pretende resolver, antes de definir telhas e isolamento.</li>
          <li><strong>Proposta:</strong> confirme o que inclui o orçamento: avaliação, estrutura, telhas, arremates, drenagem e retirada de materiais antigos, conforme o caso.</li>
        </ol>
        <p>Envie fotos feitas do chão ou de outro local seguro. Não suba ao telhado para preparar o pedido. A Engeum confirma a disponibilidade e o escopo para o endereço.</p>
      </div>
    </section>
  </>;
}
