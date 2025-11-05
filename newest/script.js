 const priceFmt = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });

    
    let cart = JSON.parse(localStorage.getItem('flaire_cart') || '[]');
    let savedUser = JSON.parse(localStorage.getItem('user') || 'null');

    
    const dataProducts = [
  {id: 1, title: 'Classic Hoodie', price: 4850, img: 'https://images.unsplash.com/photo-1582719188393-bb71ca45dbb9?w=800&auto=format&fit=crop&q=60', category: 'hoodies', desc: 'Cozy, soft, and built to last.'},
  {id: 2, title: 'Graphic Tee + Tote', price: 15000, img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=60', category: 'tees', desc: 'Soft cotton tee paired with a canvas tote.'},
  {id: 3, title: 'Minimalist Cap', price: 5000, img: 'https://images.unsplash.com/photo-1625698311031-f0dd15be5144?w=800&auto=format&fit=crop&q=60', category: 'accessories', desc: 'Adjustable, breathable cap.'},
  {id: 4, title: 'Denim Overalls', price: 35000, img: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=60', category: 'pants', desc: 'Trendy denim overalls for casual wear.'},
  {id: 5, title: 'Slim Fit Trousers', price: 18000, img: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&auto=format&fit=crop&q=60', category: 'pants', desc: 'Perfect blend of comfort and style.'},
  {id: 6, title: 'Oxford Shirt', price: 25000, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&auto=format&fit=crop&q=60', category: 'shirts', desc: 'Smart casual shirt for any occasion.'},
  {id: 7, title: 'Wedding Gown', price: 120000, img: 'https://images.unsplash.com/photo-1520975918319-32d87f1aab9c?w=400&auto=format&fit=crop&q=60', category: 'dresses', desc: 'Elegant gown designed for special moments.'},
  {id: 8, title: 'Business Suit', price: 95000, img: 'https://images.unsplash.com/photo-1594938298603-c8148b4d8b99?w=400&auto=format&fit=crop&q=60', category: 'suits', desc: 'Tailored to perfection for professionals.'},
  {id: 9, title: 'Denim Jacket', price: 30000, img: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&auto=format&fit=crop&q=60', category: 'jackets', desc: 'Classic denim with a modern cut.'},
  {id: 10, title: 'Summer Dress', price: 28000, img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&auto=format&fit=crop&q=60', category: 'dresses', desc: 'Lightweight and breezy for hot days.'},
  {id: 11, title: 'Leather Belt', price: 7000, img: 'https://images.unsplash.com/photo-1602810318383-ea7b1efc3e90?w=400&auto=format&fit=crop&q=60', category: 'accessories', desc: 'Durable leather belt with metal buckle.'},
  {id: 12, title: 'Running Sneakers', price: 40000, img: 'https://images.unsplash.com/photo-1600185365483-26d7adf3c3d1?w=400&auto=format&fit=crop&q=60', category: 'shoes', desc: 'Comfortable sneakers built for performance.'},
  {id: 13, title: 'Wool Scarf', price: 10000, img: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=400&auto=format&fit=crop&q=60', category: 'accessories', desc: 'Keep warm with this cozy wool scarf.'},
  {id: 14, title: 'Casual Polo', price: 15000, img: 'https://images.unsplash.com/photo-1599940836035-d4db0f7a8c66?w=400&auto=format&fit=crop&q=60', category: 'shirts', desc: 'Everyday polo with a comfortable fit.'},
  {id: 15, title: 'Leather Jacket', price: 60000, img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&auto=format&fit=crop&q=60', category: 'jackets', desc: 'Edgy and timeless leather jacket.'},
  {id: 16, title: 'Formal Trousers', price: 22000, img: 'https://images.unsplash.com/photo-1587583773595-379c2cbe2d4c?w=400&auto=format&fit=crop&q=60', category: 'pants', desc: 'Ideal for office wear and formal events.'},
  {id: 17, title: 'Maxi Dress', price: 35000, img: 'https://images.unsplash.com/photo-1551854838-1f9c8a3f21c2?w=400&auto=format&fit=crop&q=60', category: 'dresses', desc: 'Elegant flowy dress for evening wear.'},
  {id: 18, title: 'Graphic Hoodie', price: 27000, img: 'https://images.unsplash.com/photo-1539533113208-4c9f3d2a2c14?w=400&auto=format&fit=crop&q=60', category: 'hoodies', desc: 'Stylish hoodie with bold graphics.'},
  {id: 19, title: 'Chelsea Boots', price: 55000, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&auto=format&fit=crop&q=60', category: 'shoes', desc: 'Classic leather boots with elastic sides.'},
  {id: 20, title: 'Bomber Jacket', price: 45000, img: 'https://images.unsplash.com/photo-1562157873-818bc0726f64?w=400&auto=format&fit=crop&q=60', category: 'jackets', desc: 'Trendy bomber jacket with modern cut.'},
  {id: 21, title: 'Sports Tracksuit', price: 30000, img: 'https://images.unsplash.com/photo-1598970434795-0c54fe7c0642?w=400&auto=format&fit=crop&q=60', category: 'sportswear', desc: 'Breathable and flexible tracksuit for workouts.'},
  {id: 22, title: 'Wool Beanie', price: 6000, img: 'https://images.unsplash.com/photo-1602810318255-53d58e32e41d?w=400&auto=format&fit=crop&q=60', category: 'accessories', desc: 'Warm knitted beanie for winter.'},
  {id: 23, title: 'Trench Coat', price: 70000, img: 'https://images.unsplash.com/photo-1520975918319-32d87f1aab9c?w=400&auto=format&fit=crop&q=60', category: 'jackets', desc: 'Classic trench coat with a modern fit.'},
  {id: 24, title: 'Graphic Sweatshirt', price: 25000, img: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=400&auto=format&fit=crop&q=60', category: 'sweatshirts', desc: 'Soft sweatshirt with bold graphics.'},
  {id: 25, title: 'Chinos Pants', price: 20000, img: 'https://images.unsplash.com/photo-1587583773595-379c2cbe2d4c?w=400&auto=format&fit=crop&q=60', category: 'pants', desc: 'Casual chinos made from breathable cotton.'},
  {id: 26, title: 'Ankara Dress', price: 32000, img: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400&auto=format&fit=crop&q=60', category: 'dresses', desc: 'Vibrant African print dress with unique patterns.'},
  {id: 27, title: 'Leather Handbag', price: 45000, img: 'https://images.unsplash.com/photo-1600180758890-6b94519a1ef2?w=400&auto=format&fit=crop&q=60', category: 'accessories', desc: 'Premium leather handbag for daily elegance.'},
  {id: 28, title: 'White Sneakers', price: 38000, img: 'https://images.unsplash.com/photo-1606813902917-8b94a05f7e94?w=400&auto=format&fit=crop&q=60', category: 'shoes', desc: 'Classic white sneakers with a minimalist look.'}
];

    const productGrid = document.getElementById('productGrid');
    const cartCountEl = document.getElementById('cartCount');
    const cartItemsEl = document.getElementById('cartItems');
    const cartTotalEl = document.getElementById('cartTotal');
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalPrice = document.getElementById('modalPrice');
    const modalAdd = document.getElementById('modalAdd');
    const historyList = document.getElementById('historyList');

   
    function renderProducts(products = dataProducts) {
      productGrid.innerHTML = '';
      for (const p of products) {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.innerHTML = `
          <img src="${p.img}" alt="${p.title}" loading="lazy" />
          <div class="meta">
            <div>
              <div class="title">${p.title}</div>
              <div style="color:var(--muted);font-size:.9rem">${p.desc}</div>
            </div>
            <div class="price">${priceFmt.format(p.price)}</div>
          </div>
          <div class="btn-row" style="margin-top:.5rem">
            <button class="btn" data-add="${p.id}">Add</button>
            <button class="btn secondary" data-qv="${p.id}">Quick view</button>
          </div>
        `;
        productGrid.appendChild(card);
      }
    }

 
    function updateCartUI() {
      cartCountEl.textContent = cart.reduce((s,i)=>s+i.qty,0);
      cartItemsEl.innerHTML = '';
      let total = 0;
      for(const item of cart){
        total += item.qty * item.price;
        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
          <img src="${item.img}" alt="${item.title}" />
          <div style="flex:1">
            <div style="display:flex;justify-content:space-between"><div>${item.title}</div><div style="font-weight:700">${priceFmt.format(item.price)}</div></div>
            <div style="display:flex;gap:.5rem;align-items:center;margin-top:.5rem">
              <button class="btn secondary" data-decrease="${item.id}">-</button>
              <div style="min-width:24px;text-align:center">${item.qty}</div>
              <button class="btn" data-increase="${item.id}">+</button>
            </div>
          </div>
        `;
        cartItemsEl.appendChild(el);
      }
      cartTotalEl.textContent = priceFmt.format(total);
      localStorage.setItem('flaire_cart', JSON.stringify(cart));
    }

    function addToCartById(id, qty=1){
      const product = dataProducts.find(p=>p.id===id);
      if(!product) return;
      const existing = cart.find(c=>c.id===id);
      if(existing){ existing.qty += qty; }
      else { cart.push({id:product.id,title:product.title,price:product.price,qty, img:product.img}); }
      updateCartUI();
    }

    
    productGrid.addEventListener('click',(e)=>{
      const addBtn = e.target.closest('[data-add]');
      const qvBtn = e.target.closest('[data-qv]');
      if(addBtn){ const id = parseInt(addBtn.getAttribute('data-add'),10); addToCartById(id); openCart(); }
      if(qvBtn){ const id = parseInt(qvBtn.getAttribute('data-qv'),10); openModalForId(id); }
    });

    
    function openModalForId(id){
      const p = dataProducts.find(x=>x.id===id);
      if(!p) return;
      modalImg.src = p.img;
      modalTitle.textContent = p.title;
      modalDesc.textContent = p.desc;
      modalPrice.textContent = priceFmt.format(p.price);
      modal.classList.add('open');
      modal.setAttribute('aria-hidden','false');
      modal.style.display = 'flex';
      
      modalAdd.dataset.productId = p.id;
    }
    function closeModal(){ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); modal.style.display = 'none'; }

    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('openQuickView').addEventListener('click', ()=>openModalForId(1));
    modalAdd.addEventListener('click', ()=>{
      const id = parseInt(modalAdd.dataset.productId,10);
      if(id) addToCartById(id);
      closeModal();
      openCart();
    });
    modal.addEventListener('click',(e)=>{ if(e.target===modal) closeModal(); });

    
    document.getElementById('searchInput').addEventListener('input',(e)=>{
      const q = e.target.value.trim().toLowerCase();
      const filtered = dataProducts.filter(p=> p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
      renderProducts(filtered);
    });

    document.getElementById('sortSelect').addEventListener('change',(e)=>{
      const val = e.target.value;
      let copy = [...dataProducts];
      if(val==='price-asc') copy.sort((a,b)=>a.price-b.price);
      if(val==='price-desc') copy.sort((a,b)=>b.price-a.price);
      renderProducts(copy);
    });

    
    const cartDrawer = document.getElementById('cartDrawer');
    document.getElementById('openCart').addEventListener('click', openCart);
    document.getElementById('closeCart').addEventListener('click', closeCart);

    function openCart(){ cartDrawer.classList.add('open'); cartDrawer.setAttribute('aria-hidden','false'); document.getElementById('openCart').setAttribute('aria-expanded','true'); }
    function closeCart(){ cartDrawer.classList.remove('open'); cartDrawer.setAttribute('aria-hidden','true'); document.getElementById('openCart').setAttribute('aria-expanded','false'); }

    cartItemsEl.addEventListener('click',(e)=>{
      const inc = e.target.closest('[data-increase]');
      const dec = e.target.closest('[data-decrease]');
      if(inc){ const id = parseInt(inc.getAttribute('data-increase'),10); const item = cart.find(c=>c.id===id); if(item){ item.qty++; updateCartUI(); } }
      if(dec){ const id = parseInt(dec.getAttribute('data-decrease'),10); const item = cart.find(c=>c.id===id); if(item){ item.qty--; if(item.qty<=0){ cart = cart.filter(c=>c.id!==id); } updateCartUI(); } }
    });

    
    document.getElementById("checkout").addEventListener("click", function (e) {
      e.preventDefault();
      let cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      if(cartTotal <= 0){ alert("🛒 Your cart is empty!"); return; }

      
      const user = JSON.parse(localStorage.getItem("user") || 'null');
      const customerEmail = user ? user.email : (document.getElementById('email').value || '');
      const customerName = user ? user.username : (document.getElementById('UserName').value || 'Guest');

      if(!customerEmail){ alert("Please provide an email in Customer Information before checkout."); return; }

      const handler = PaystackPop.setup({
        key: 'pk_live_e12f29d2699eaafda25a49566567fe0398cc6fff',  
        email: customerEmail,
        amount: cartTotal * 100,
        currency: "NGN",
        ref: 'ZEEMAH_' + Math.floor((Math.random() * 1000000000) + 1),
        metadata: {
          custom_fields: [
            { display_name: "Buyer", value: customerName }
          ]
        },
        callback: function(response){
          alert('✅ Payment successful! Reference: ' + response.reference);

          
          cart = [];
          updateCartUI();
          closeCart();

          
          let history = JSON.parse(localStorage.getItem("transactions") || "[]");
          history.push({
            name: customerName,
            email: customerEmail,
            reference: response.reference,
            date: new Date().toLocaleString()
          });
          localStorage.setItem("transactions", JSON.stringify(history));
          renderHistory();
        },
        onClose: function(){
          alert('❌ Transaction cancelled.');
        }
      });
      handler.openIframe();
    });

    
    function renderHistory(){
      let history = JSON.parse(localStorage.getItem("transactions") || "[]");
      historyList.innerHTML = "";
      if(history.length === 0) {
        historyList.innerHTML = "<li style='color:var(--muted)'>No transactions yet.</li>";
        return;
      }
      history.forEach((txn, index) => {
        let li = document.createElement("li");
        li.textContent = `${index + 1}. ${txn.name} (${txn.email}) → Ref: ${txn.reference} on ${txn.date}`;
        historyList.appendChild(li);
      });
    }

    
    document.getElementById('loginForm').addEventListener('submit', function(e){
      e.preventDefault();
      const username = document.getElementById('UserName').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('retype-password').value;
      const status = document.getElementById('loginStatus');

      if(password !== confirmPassword){
        status.textContent = '❌ Passwords do not match.';
        status.style.color = 'red';
        return;
      }

      
      const userData = { username, email };
      localStorage.setItem('user', JSON.stringify(userData));
      savedUser = userData;
      status.textContent = '✅ Info saved.';
      status.style.color = 'green';
      setTimeout(()=> status.textContent = '', 2500);
      e.target.reset();
    });

    document.getElementById('newsletterForm').addEventListener('submit',(e)=>{
      e.preventDefault();
      let email = document.getElementById("newsletterEmail").value.trim();
      document.getElementById("newsletterMsg").textContent = `Thanks! ${email} subscribed.`;
      e.target.reset();
    });

    document.getElementById('contactForm').addEventListener('submit',(e)=>{
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      document.getElementById('contactMsg').textContent = `Thanks ${name || ''}! We'll reply to you at the email provided. Courtesy ZEEMAH`;
      e.target.reset();
    });
    document.getElementById('emailBtn').addEventListener('click',()=>{ window.location.href = 'mailto:praisehenshaw56@gmail.com'; });

    
    const navToggle = document.querySelector('.nav-toggle');
    const navUL = document.querySelector('nav ul');
    navToggle.addEventListener('click', ()=>{
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navUL.style.display = expanded ? 'none' : 'flex';
      navUL.style.flexDirection = 'column';
      navUL.style.position = 'absolute';
      navUL.style.right = '1rem';
      navUL.style.top = '66px';
      navUL.style.background = 'var(--bg)';
      navUL.style.padding = '1rem';
      navUL.style.borderRadius = '8px';
      navUL.style.boxShadow = 'var(--card-shadow)';
      navUL.setAttribute('aria-hidden', String(expanded));
    });

  

  const themeToggle = document.getElementById('themeToggle');

  
  function setTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
      themeToggle.textContent = '☀️'; 
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
      themeToggle.textContent = '🌙'; 
    }
    localStorage.setItem('theme', theme);
  }

 
  const savedTheme = localStorage.getItem('theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  setTheme(savedTheme);

  
  themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark');
    setTheme(isDark ? 'light' : 'dark');
  });
   
    function init(){
      renderProducts();
      updateCartUI();
      renderHistory();
    }

   
    window.addEventListener('keydown',(e)=>{
      if(e.key === 'Escape') { closeCart(); closeModal(); }
    });

  
      const scrollTopBtn = document.getElementById('scrollTopBtn');
      window.addEventListener('scroll', () => {
        if (window.scrollY > 300) scrollTopBtn.style.display = 'block'; else scrollTopBtn.style.display = 'none';
      });
      scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    init();
