import { useEffect } from 'react';
import ProductShell from '../components/ProductShell.jsx';
import { productImage, tastingMenus } from '../lib/menu.js';

function MenuCarousel() {
  return <div className="client-tasting-carousel" role="region" tabIndex={0} aria-label="Menus degustação">
    {tastingMenus.map(menu => (
      <article className="client-tasting-card" key={menu.id}>
        <div className="client-menu-photo" aria-label={`Pratos do ${menu.name}`}>
          {menu.items.map((item, itemIndex) => <figure className="client-menu-dish" key={`${item.id}-${itemIndex}`}>
            <img src={productImage(item.id)} alt="" loading="lazy" decoding="async"/>
            <figcaption>{item.name}</figcaption>
          </figure>)}
        </div>
        <div className="client-tasting-card-copy"><h3>{menu.name}</h3><a className="product-button secondary" href={`/cliente/cardapio?menu=${encodeURIComponent(menu.id)}`}>Conhecer o menu</a></div>
      </article>
    ))}
  </div>;
}

export default function Home() {
  useEffect(() => {
    const root = document.querySelector('.product-home');
    if (!root) return undefined;
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        root.style.setProperty('--home-bg-scroll', `${Math.round(window.scrollY * 0.12)}px`);
        frame = 0;
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      if (frame) window.cancelAnimationFrame(frame);
      root.style.removeProperty('--home-bg-scroll');
    };
  }, []);

  return <ProductShell publicHome title="" description="">
    <section className="client-seasonal-banner" aria-labelledby="seasonal-banner-title">
      <img className="seasonal-banner-background" src="/images/litoral-tropical-dourado.jpg" alt="" fetchPriority="high"/>
      <div className="seasonal-banner-copy">
        <h1 id="seasonal-banner-title">Novo menu <span>sazonal</span></h1>
        <p>Sabores inspirados no litoral para esta estação.</p>
        <div className="product-actions"><a className="product-button" href="/cliente/reservar">Realizar reserva</a><a className="product-button secondary" href="/cliente/cardapio">Conferir cardápio</a></div>
      </div>
      <div className="seasonal-banner-visual" role="img" aria-label="Colagem de pratos sobre o retrato do chef">
        <img className="seasonal-chef-image" src="/images/chef-carmy.jpg" alt="" loading="lazy"/>
        <span className="seasonal-chef-caption">Criação do <strong>Chef Carmy</strong></span>
        <img className="seasonal-dish seasonal-dish-main" src={productImage('PRI001')} alt="" loading="lazy"/>
        <img className="seasonal-dish seasonal-dish-small" src={productImage('ENT002')} alt="" loading="lazy"/>
        <img className="seasonal-dish seasonal-dish-dessert" src={productImage('SOB001')} alt="" loading="lazy"/>
        <span className="seasonal-banner-shape" />
      </div>
    </section>
    <section className="client-tasting-section" aria-labelledby="client-menus-title"><div className="client-tasting-heading"><h2 id="client-menus-title">Menus degustação</h2></div><MenuCarousel/></section>
  </ProductShell>;
}
