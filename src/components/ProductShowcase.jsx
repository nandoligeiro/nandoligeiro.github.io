import './ProductShowcase.css'

const products = [
  { name: 'SpecJam', mark: 'S/', category: 'SPECIFICATION & DELIVERY', status: 'Disponível via PyPI', description: 'Meta-harness independente de fornecedor para transformar intenção em fluxos de engenharia auditáveis, com memória governada e sessões isoladas.', tags: ['Python', 'SDD', 'Agent harness'], repo: 'SpecJam', docs: '#quick-start', action: 'Instalação e documentação' },
  { name: 'AgentJam', mark: 'A/', category: 'AGENT INFRASTRUCTURE', status: 'Developer preview', description: 'Workspace local-first para construir, executar, observar e governar agentes persistentes, com distribuição experimental via GHCR.', tags: ['Agents', 'Runtime', 'GHCR'], repo: 'agentjam', docs: '/blob/main/docs/enterprise/QUICKSTART.md', action: 'Quickstart', note: 'Experimental; não conectar repositórios sensíveis.' },
  { name: 'MirrorJam', mark: 'M/', category: 'EVENT STREAMING', status: 'Em desenvolvimento', description: 'Motor de replicação Kafka-to-Kafka em Rust, independente de nuvem, com foco em semântica de entrega, recursos limitados e observabilidade.', tags: ['Rust', 'Kafka', 'Helm'], repo: 'mirrorjam', docs: '/blob/main/docs/quickstart.md', action: 'Quickstart experimental', note: 'Sem release de produção.' },
]

export default function ProductShowcase() {
  return (
    <section className="jam-showcase" id="products" aria-labelledby="jam-title">
      <div className="jam-intro">
        <p className="jam-eyebrow">INDEPENDENT OPEN-SOURCE ENGINEERING · BY FERNANDO COSTA</p>
        <h1 id="jam-title">Engineering tools.<br /><em>Built with intention.</em></h1>
        <p className="jam-lead">Ferramentas abertas para especificar software, operar agentes de IA e replicar eventos. Um ecossistema de produtos independentes, com responsabilidade de engenharia.</p>
        <div className="jam-actions"><a href="#jam-catalog">Explorar produtos ↓</a><a href="https://github.com/nandoligeiro">GitHub ↗</a></div>
      </div>
      <div className="jam-catalog" id="jam-catalog">
        {products.map(product => {
          const url = 'https://github.com/nandoligeiro/' + product.repo
          return (
            <article className="jam-product" key={product.name} id={product.name.toLowerCase()}>
              <div className="jam-product-top"><span className="jam-mark" aria-hidden="true">{product.mark}</span><span>{product.status}</span></div>
              <p className="jam-eyebrow">{product.category}</p>
              <h2>{product.name}</h2>
              <p className="jam-description">{product.description}</p>
              <div className="jam-tags">{product.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              {product.note && <p className="jam-note">{product.note}</p>}
              <div className="jam-links"><a href={url + product.docs}>{product.action} ↗</a><a href={url}>Código ↗</a></div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
