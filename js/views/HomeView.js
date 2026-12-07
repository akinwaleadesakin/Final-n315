const money = (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

export default class HomeView {
  render(products) {
    return `
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">MAKE EVERY MORNING YOURS</p>
          <h1>Your perfect cup<br><em>starts here.</em></h1>
          <p class="hero-description">From quick weekday coffees to slow Sunday mornings, find the machine that makes every sip feel special.</p>
          <a class="button button-dark" href="#home#featured">SHOP COFFEE MAKERS <span>→</span></a>
          <div class="hero-note"><span class="note-line"></span> A LITTLE MORE JOY IN EVERY CUP</div>
        </div>
        <div class="hero-image-wrap">
          <img src="images/hero-coffee.svg" alt="Illustration of a modern coffee maker with a freshly brewed cup">
          <div class="hero-sticker">YOUR<br>DAILY<br><strong>RITUAL</strong></div>
        </div>
      </section>
      <section class="benefit-strip">
        <div><span>✦</span><strong>Find your fit</strong><small>Options for every routine</small></div>
        <div><span>♧</span><strong>Easy mornings</strong><small>Simple, convenient brewing</small></div>
        <div><span>♡</span><strong>Made for you</strong><small>Love your daily coffee ritual</small></div>
      </section>
      <section class="catalog-section" id="featured">
        <div class="section-heading">
          <div><p class="eyebrow">THE KEURIG EDIT</p><h2>Meet your new <em>coffee companion.</em></h2></div>
          <p>Great coffee starts with the right machine. Explore the collection and find the one that feels just right.</p>
        </div>
        <div class="product-grid">
          ${products.map((product, index) => `
            <article class="product-card">
              <a class="product-image" href="#home" aria-label="${product.name}">
                ${index < 3 ? '<span class="product-tag">BEST SELLER</span>' : ""}
                <img src="${product.image}" alt="${product.name}">
              </a>
              <div class="product-info">
                <p class="product-type">${product.category}</p>
                <h3>${product.name}</h3>
                <div class="product-bottom"><strong>${money(product.price)}</strong><button class="button button-small" data-buy="${product.id}">BUY NOW <span>→</span></button></div>
              </div>
            </article>`).join("")}
        </div>
      </section>
      <section class="story-section" id="story">
        <div class="story-image"><img src="images/coffee-lifestyle.svg" alt="Coffee cup and coffee beans"></div>
        <div class="story-copy"><p class="eyebrow">A BETTER WAY TO BEGIN</p><h2>Make space for<br><em>the good stuff.</em></h2><p>We believe the best part of the day can be the simplest: a favorite mug, a fresh cup, and a moment that belongs to you. That's why we're bringing together coffee makers for every kind of coffee person.</p><a class="text-link" href="#home#featured">FIND YOUR COFFEE MAKER <span>→</span></a></div>
      </section>`;
  }
}