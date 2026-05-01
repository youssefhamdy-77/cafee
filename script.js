document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    // ----------------------------------------------------------------
    // Global Utilities
    // ----------------------------------------------------------------
    
    // Toast Notification
    const toastContainer = document.getElementById('toast-container');
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--amber-primary)" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            <span>${message}</span>
        `;
        toastContainer.appendChild(toast);
        
        setTimeout(() => toast.classList.add('show'), 10);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }

    // Magnetic Buttons
    document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: "power2.out" });
        });
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        });
    });

    // Custom Cursor
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');
    if (cursorDot && cursorOutline && window.innerWidth > 768) {
        window.addEventListener('mousemove', (e) => {
            cursorDot.style.left = `${e.clientX}px`; cursorDot.style.top = `${e.clientY}px`;
            cursorOutline.animate({ left: `${e.clientX}px`, top: `${e.clientY}px` }, { duration: 400, fill: "forwards" });
        });
        document.querySelectorAll('a, button, .tilt-card, .floating-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.style.width = '60px'; cursorOutline.style.height = '60px';
                cursorOutline.style.backgroundColor = 'rgba(212, 175, 55, 0.1)'; cursorOutline.style.borderColor = 'rgba(212, 175, 55, 0.8)';
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.style.width = '40px'; cursorOutline.style.height = '40px';
                cursorOutline.style.backgroundColor = 'transparent'; cursorOutline.style.borderColor = 'rgba(212, 175, 55, 0.4)';
            });
        });
    }

    // Canvas Steam Effect
    const canvas = document.getElementById('steam-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth; canvas.height = window.innerHeight;
        let particlesArray = [];
        class Particle {
            constructor() {
                this.x = (canvas.width / 2) + (Math.random() * 200 - 100);
                this.y = canvas.height - (Math.random() * 200);
                this.size = Math.random() * 80 + 40;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * -1 - 0.5;
                this.opacity = Math.random() * 0.15;
            }
            update() {
                this.x += this.speedX; this.y += this.speedY;
                if (this.size < 150) this.size += 0.2;
                if (this.y < canvas.height / 3) this.opacity -= 0.002;
                if (this.opacity <= 0 || this.y < 0) {
                    this.x = (canvas.width / 2) + (Math.random() * 200 - 100);
                    this.y = canvas.height;
                    this.size = Math.random() * 80 + 40;
                    this.opacity = Math.random() * 0.15;
                }
            }
            draw() {
                ctx.fillStyle = `rgba(255, 245, 230, ${this.opacity})`;
                ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill();
            }
        }
        for (let i = 0; i < 40; i++) particlesArray.push(new Particle());
        function animateSteam() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particlesArray.forEach(p => { p.update(); p.draw(); });
            requestAnimationFrame(animateSteam);
        }
        animateSteam();
        window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });
    }

    // ----------------------------------------------------------------
    // Animations & Interactions
    // ----------------------------------------------------------------
    const introTl = gsap.timeline();
    introTl.to('.intro-logo', { opacity: 1, duration: 1.5, ease: 'power2.inOut' })
        .to('.intro-logo', { opacity: 0, duration: 1, delay: 0.5, ease: 'power2.inOut' })
        .to('.intro-overlay', { y: '-100%', duration: 1.2, ease: 'power4.inOut' }, "-=0.2")
        .fromTo('#hero-img', { scale: 1.5, filter: 'brightness(0.3)' }, { scale: 1.05, filter: 'brightness(1)', duration: 3, ease: 'power3.out' }, "-=1")
        .to('.hero-brand-name', { x: '0%', duration: 1.8, ease: 'power4.out' }, "-=2.5")
        .to('.hero-headline', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, "-=1.8")
        .to('.hero-subtitle', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, "-=1.5")
        .to('.hero-cta', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, "-=1.2")
        .to('.nav-logo, .nav-actions', { opacity: 1, duration: 1, stagger: 0.2 }, "-=1.5")
        .to('.nav-links li', { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, "-=1.5")
        .to('.floating-card', { opacity: 1, duration: 1, stagger: 0.3 }, "-=1.0");

    document.querySelectorAll('.slide-in-left').forEach(card => { gsap.fromTo(card, { x: -100, opacity: 0 }, { x: 0, opacity: 1, duration: 1.5, ease: 'power3.out', scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" } }); });
    document.querySelectorAll('.slide-in-right').forEach(card => { gsap.fromTo(card, { x: 100, opacity: 0 }, { x: 0, opacity: 1, duration: 1.5, ease: 'power3.out', scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" } }); });
    gsap.utils.toArray('.img-parallax').forEach(parallax => { gsap.to(parallax, { yPercent: 15, ease: "none", scrollTrigger: { trigger: parallax.parentElement, start: "top bottom", end: "bottom top", scrub: true } }); });

    function setupTiltEffect(elements) {
        elements.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const rotateX = (((e.clientY - rect.top) - (rect.height / 2)) / (rect.height / 2)) * -3; 
                const rotateY = (((e.clientX - rect.left) - (rect.width / 2)) / (rect.width / 2)) * 3;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
            });
            card.addEventListener('mouseleave', () => { card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`; card.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)'; });
            card.addEventListener('mouseenter', () => { card.style.transition = 'none'; });
        });
    }
    setupTiltEffect(document.querySelectorAll('.tilt-card'));

    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });

    // ----------------------------------------------------------------
    // Data & Menu
    // ----------------------------------------------------------------
    const menuData = [
        { id: 'c1', category: 'cold', name: 'Iced Americano', price: 95, desc: 'A perfectly extracted espresso poured over ice and filtered water.', img: 'image/cold drinks/Iced Americano _ Pour Moment.png' },
        { id: 'c2', category: 'cold', name: 'Iced Latte', price: 115, desc: 'Smooth espresso chilled with premium cold milk and ice.', img: 'image/cold drinks/Iced Latte _ Side Glow.png' },
        { id: 'c3', category: 'cold', name: 'Iced Spanish Latte', price: 135, desc: 'A sweet, creamy blend of condensed milk, espresso, and ice.', img: 'image/cold drinks/Iced Spanish Latte _ Cinematic.png' },
        { id: 'c4', category: 'cold', name: 'Cold Brew', price: 140, desc: 'Slow-steeped for 24 hours to deliver a smooth, bold profile.', img: 'image/cold drinks/Cold Brew _ Macro Detail.png' },
        { id: 'c5', category: 'cold', name: 'Iced Mocha', price: 130, desc: 'Rich chocolate, robust espresso, and cold milk over ice.', img: 'image/cold drinks/Iced Mocha _ Drizzle Moment.png' },
        { id: 'c6', category: 'cold', name: 'Caramel Frappé', price: 150, desc: 'Blended ice masterpiece layered with artisanal caramel.', img: 'image/cold drinks/Caramel Frapp_ _ Macro Detail.png' },
        { id: 'c7', category: 'cold', name: 'Vanilla Iced Coffee', price: 125, desc: 'Madagascar vanilla infused with our signature cold espresso.', img: 'image/cold drinks/Vanilla Iced Coffee _ Macro Detail.png' },
        { id: 'c8', category: 'cold', name: 'Matcha Iced Latte', price: 155, desc: 'Ceremonial grade matcha whisked to perfection with cold milk.', img: 'image/cold drinks/Matcha Latte _ Pour Shot.png' },
        { id: 'c9', category: 'cold', name: 'Iced Chocolate', price: 120, desc: 'Deep, dark cocoa poured over ice for ultimate refreshment.', img: 'image/cold drinks/Iced Chocolate _ Styled Flatlay.png' },
        { id: 'c10', category: 'cold', name: 'Strawberry Smoothie', price: 145, desc: 'Freshly blended strawberry purée for a bright, fruity escape.', img: 'image/cold drinks/Strawberry Smoothie _ Styled.png' },
        { id: 'c11', category: 'cold', name: 'Mango Passion Cooler', price: 150, desc: 'A tropical infusion of mango and passionfruit on ice.', img: 'image/cold drinks/Mango Passion _ Styled.png' },
        { id: 'h1', category: 'hot', name: 'Espresso', price: 75, desc: 'A single, intense shot of our signature dark roast.', img: 'image/hot drinks/Espresso _ Classic.png' },
        { id: 'h2', category: 'hot', name: 'Double Espresso', price: 95, desc: 'A robust double extraction for true coffee connoisseurs.', img: 'image/hot drinks/Double Espresso _ Top-Down.png' },
        { id: 'h3', category: 'hot', name: 'Americano', price: 90, desc: 'Rich espresso softened with hot filtered water.', img: 'image/hot drinks/Americano _ Pour Shot.png' },
        { id: 'h4', category: 'hot', name: 'Cappuccino', price: 115, desc: 'Equal parts espresso, steamed milk, and velvety foam.', img: 'image/hot drinks/Cappuccino _ Top-Down.png' },
        { id: 'h5', category: 'hot', name: 'Caffè Latte', price: 120, desc: 'A generous pour of steamed milk gently kissing dark espresso.', img: 'image/hot drinks/Caff_ Latte _ Top-Down.png' },
        { id: 'h6', category: 'hot', name: 'Flat White', price: 125, desc: 'Micro-foamed milk folded carefully over a double ristretto.', img: 'image/image1.jpg' },
        { id: 'h7', category: 'hot', name: 'Spanish Latte', price: 135, desc: 'A luscious, sweet profile powered by condensed milk.', img: 'image/image2.jpg' },
        { id: 'h8', category: 'hot', name: 'Mocha', price: 130, desc: 'The perfect marriage of rich chocolate and bold espresso.', img: 'image/image3.jpg' },
        { id: 'h9', category: 'hot', name: 'Hot Chocolate', price: 115, desc: 'Luxurious molten cocoa gently steamed to a comforting warmth.', img: 'image/image4.jpg' },
        { id: 'h10', category: 'hot', name: 'Turkish Coffee', price: 85, desc: 'Finely milled and slowly brewed in a traditional cezve.', img: 'image/image5.jpg' },
        { id: 'h11', category: 'hot', name: 'Macchiato', price: 95, desc: 'An espresso shot delicately "marked" with a dollop of foam.', img: 'image/image1.jpg' },
        { id: 'h12', category: 'hot', name: 'Caramel Latte', price: 135, desc: 'Steamed milk and espresso layered with golden caramel ribbons.', img: 'image/image2.jpg' },
        { id: 'h13', category: 'hot', name: 'Vanilla Cappuccino', price: 130, desc: 'Classic cappuccino elevated by sweet vanilla essence.', img: 'image/image3.jpg' },
        { id: 'd1', category: 'dessert', name: 'Chocolate Lava Cake', price: 165, desc: 'Decadent dark chocolate cake with a molten, flowing center.', img: 'image/image4.jpg' },
        { id: 'd2', category: 'dessert', name: 'Classic Cheesecake', price: 150, desc: 'New York style cheesecake on a buttery graham crust.', img: 'image/image5.jpg' },
        { id: 'd3', category: 'dessert', name: 'Lotus Cheesecake', price: 170, desc: 'A rich cheesecake topped with signature Lotus Biscoff cream.', img: 'image/image1.jpg' },
        { id: 'd4', category: 'dessert', name: 'Tiramisu Cup', price: 160, desc: 'Layers of espresso-soaked ladyfingers and mascarpone cream.', img: 'image/image2.jpg' },
        { id: 'd5', category: 'dessert', name: 'Brownie Slice', price: 120, desc: 'Fudgy, dense, and intensely chocolatey artisan brownie.', img: 'image/image3.jpg' },
        { id: 'd6', category: 'dessert', name: 'Red Velvet Cake', price: 155, desc: 'Moist crimson cake layered with delicate cream cheese frosting.', img: 'image/image4.jpg' },
        { id: 'd7', category: 'dessert', name: 'Caramel Éclair', price: 130, desc: 'Choux pastry filled with cream and glazed in soft caramel.', img: 'image/image5.jpg' },
        { id: 'd8', category: 'dessert', name: 'Pistachio Croissant', price: 145, desc: 'A flaky, golden crescent filled with rich pistachio paste.', img: 'image/image1.jpg' },
        { id: 'd9', category: 'dessert', name: 'Almond Croissant', price: 135, desc: 'Twice-baked croissant filled with sweet frangipane.', img: 'image/image2.jpg' },
        { id: 'd10', category: 'dessert', name: 'Cinnamon Roll', price: 125, desc: 'Warm, fluffy roll spiraled with Ceylon cinnamon and icing.', img: 'image/image3.jpg' },
        { id: 'd11', category: 'dessert', name: 'Honey Cake', price: 150, desc: 'Delicate layers of honey-infused sponge and sour cream frosting.', img: 'image/image4.jpg' },
        { id: 'd12', category: 'dessert', name: 'Chocolate Tart', price: 140, desc: 'A crisp buttery shell filled with dark chocolate ganache.', img: 'image/image5.jpg' },
        { id: 'd13', category: 'dessert', name: 'Mini Pancake Bites', price: 135, desc: 'Fluffy golden bites served with Belgian chocolate drizzle.', img: 'image/image1.jpg' },
        { id: 'd14', category: 'dessert', name: 'Amber Signature Dessert', price: 190, desc: 'Our majestic gold-leaf specialty creation. A true masterpiece.', img: 'image/image2.jpg' },
    ];

    const menuGrid = document.getElementById('menu-grid');
    const catBtns = document.querySelectorAll('.cat-btn');
    const icons = {
        cold: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
        hot: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3"></path></svg>`,
        dessert: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>`
    };

    function renderMenu(filter) {
        menuGrid.innerHTML = '';
        const filteredData = menuData.filter(item => item.category === filter);
        filteredData.forEach(item => {
            const card = document.createElement('div');
            card.className = `menu-item-card tilt-card dynamic-item`;
            card.innerHTML = `
                <div class="card-image-wrapper">
                    <img src="${item.img}" alt="${item.name}" class="card-image" onerror="this.src='assets/images/product1.png'">
                    <div class="category-icon-badge">${icons[item.category]}</div>
                </div>
                <div class="card-content">
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-desc">${item.desc}</p>
                    <div class="card-action">
                        <span class="card-price">${item.price} EGP</span>
                        <button class="add-to-cart-btn magnetic" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-img="${item.img}">Add to Cart</button>
                    </div>
                </div>
            `;
            menuGrid.appendChild(card);
        });
        setupTiltEffect(document.querySelectorAll('.dynamic-item.tilt-card'));
        attachCartListeners();
        gsap.fromTo('.dynamic-item', { opacity: 0, y: 30, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out' });
    }
    renderMenu('cold');

    catBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            catBtns.forEach(b => b.classList.remove('active')); btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            gsap.to('.dynamic-item', { opacity: 0, y: -20, scale: 0.95, duration: 0.3, onComplete: () => renderMenu(filter) });
        });
    });

    // ----------------------------------------------------------------
    // Cart & Checkout Logic
    // ----------------------------------------------------------------
    let cart = JSON.parse(localStorage.getItem('amber_cart')) || [];
    let selectedTipPercent = 0;
    let customTipAmt = 0;
    const SERVICE_FEE = 25;
    const PACKAGING_FEE = 15;

    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    function toggleCart() { cartDrawer.classList.toggle('active'); cartOverlay.classList.toggle('active'); }
    document.getElementById('cart-toggle').addEventListener('click', toggleCart);
    document.getElementById('close-cart').addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);
    
    document.getElementById('cart-checkout-btn').addEventListener('click', () => {
        toggleCart();
        document.querySelector('#checkout').scrollIntoView({ behavior: 'smooth' });
    });

    function saveCart() { localStorage.setItem('amber_cart', JSON.stringify(cart)); }

    function updateCartUI() {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        document.getElementById('cart-badge').innerText = totalItems;
        
        const cartContainer = document.getElementById('cart-items-container');
        const checkoutItems = document.getElementById('checkout-items');
        cartContainer.innerHTML = ''; checkoutItems.innerHTML = '';
        
        if (cart.length === 0) {
            cartContainer.innerHTML = `<div class="empty-cart-msg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg><p>Your elegant cart is empty.</p></div>`;
            checkoutItems.innerHTML = '<p class="text-secondary text-sm">Your cart is empty.</p>';
            document.getElementById('cart-subtotal').innerText = '0.00 EGP';
            document.getElementById('chk-subtotal').innerText = '0.00 EGP';
            document.getElementById('cart-total-price').innerText = '0.00 EGP';
            document.getElementById('chk-total').innerText = '0.00 EGP';
            document.getElementById('cart-tip-amt').innerText = '0.00 EGP';
            document.getElementById('chk-tip').innerText = '0.00 EGP';
            return;
        }

        let subtotal = 0;
        cart.forEach((item, index) => {
            const itemTotal = item.price * item.qty;
            subtotal += itemTotal;
            
            // Drawer Item
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <img src="${item.img}" alt="${item.name}" onerror="this.src='assets/images/product1.png'">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">${parseFloat(item.price).toFixed(2)} EGP</span>
                    <div class="cart-qty-controls">
                        <button class="qty-btn minus" data-index="${index}">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn plus" data-index="${index}">+</button>
                    </div>
                    <button class="remove-item-btn" data-index="${index}">Remove</button>
                </div>
                <div class="item-total">${itemTotal.toFixed(2)}</div>
            `;
            cartContainer.appendChild(div);

            // Checkout Item
            const chkDiv = document.createElement('div');
            chkDiv.className = 'checkout-item-sm';
            chkDiv.innerHTML = `<span>${item.qty}x ${item.name}</span> <span class="text-amber">${itemTotal.toFixed(2)} EGP</span>`;
            checkoutItems.appendChild(chkDiv);
        });

        // Calculate Totals
        let tipAmount = selectedTipPercent ? (subtotal * selectedTipPercent) : customTipAmt;
        const finalTotal = subtotal + tipAmount + SERVICE_FEE + PACKAGING_FEE;

        document.getElementById('cart-subtotal').innerText = `${subtotal.toFixed(2)} EGP`;
        document.getElementById('chk-subtotal').innerText = `${subtotal.toFixed(2)} EGP`;
        
        document.getElementById('cart-tip-amt').innerText = `${tipAmount.toFixed(2)} EGP`;
        document.getElementById('chk-tip').innerText = `${tipAmount.toFixed(2)} EGP`;

        document.getElementById('cart-total-price').innerText = `${finalTotal.toFixed(2)} EGP`;
        document.getElementById('chk-total').innerText = `${finalTotal.toFixed(2)} EGP`;

        // Attach Listeners
        document.querySelectorAll('.qty-btn.plus').forEach(btn => btn.addEventListener('click', (e) => {
            cart[e.target.dataset.index].qty++; saveCart(); updateCartUI();
        }));
        document.querySelectorAll('.qty-btn.minus').forEach(btn => btn.addEventListener('click', (e) => {
            const idx = e.target.dataset.index;
            if (cart[idx].qty > 1) { cart[idx].qty--; } else { cart.splice(idx, 1); }
            saveCart(); updateCartUI();
        }));
        document.querySelectorAll('.remove-item-btn').forEach(btn => btn.addEventListener('click', (e) => {
            cart.splice(e.target.dataset.index, 1); saveCart(); updateCartUI();
        }));
    }

    function attachCartListeners() {
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            const newBtn = btn.cloneNode(true); btn.parentNode.replaceChild(newBtn, btn);
            newBtn.addEventListener('click', (e) => {
                const btnEl = e.target;
                const id = btnEl.getAttribute('data-id');
                const existing = cart.find(i => i.id === id);
                if (existing) { existing.qty += 1; } 
                else {
                    cart.push({
                        id: id, name: btnEl.getAttribute('data-name'),
                        price: parseFloat(btnEl.getAttribute('data-price')),
                        img: btnEl.getAttribute('data-img'), qty: 1
                    });
                }
                saveCart(); updateCartUI(); showToast("Added to Amber Cart");
            });
        });
    }

    // Tip Logic
    const tipBtns = document.querySelectorAll('.tip-btn');
    const customTipInput = document.getElementById('custom-tip-input');
    tipBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            tipBtns.forEach(b => b.classList.remove('active')); btn.classList.add('active');
            if (btn.classList.contains('custom-tip-btn')) {
                customTipInput.style.display = 'block'; selectedTipPercent = 0; customTipAmt = parseFloat(customTipInput.value) || 0;
            } else {
                customTipInput.style.display = 'none';
                const val = btn.getAttribute('data-tip');
                selectedTipPercent = val.includes('%') ? parseInt(val)/100 : 0;
                customTipAmt = 0;
            }
            updateCartUI();
        });
    });
    customTipInput.addEventListener('input', (e) => { customTipAmt = parseFloat(e.target.value) || 0; updateCartUI(); });

    updateCartUI(); attachCartListeners();

    // ----------------------------------------------------------------
    // Play With Us Quiz Logic
    // ----------------------------------------------------------------
    const quizScreens = ['intro', 'q1', 'q2', 'q3', 'analyzing', 'result'];
    let currentQuizIndex = 0;
    const userAnswers = {};

    function showQuizScreen(index) {
        document.querySelectorAll('.quiz-screen').forEach(s => {
            s.classList.remove('active');
            gsap.killTweensOf(s); // Prevent animation overlap lag
        });
        const screenId = `quiz-${quizScreens[index]}`;
        const targetScreen = document.getElementById(screenId);
        targetScreen.classList.add('active');
        gsap.fromTo(targetScreen, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' });
        currentQuizIndex = index;
    }

    document.getElementById('quiz-start-btn').addEventListener('click', () => showQuizScreen(1));

    document.querySelectorAll('.quiz-opt-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const ans = e.target.getAttribute('data-ans');
            if(currentQuizIndex === 1) userAnswers.mood = ans;
            if(currentQuizIndex === 2) userAnswers.temp = ans;
            if(currentQuizIndex === 3) {
                userAnswers.flavor = ans;
                showQuizScreen(4); // Analyzing
                setTimeout(generateRecommendation, 800);
                return;
            }
            showQuizScreen(currentQuizIndex + 1);
        });
    });

    function generateRecommendation() {
        let recommendedId = 'h1'; // Default
        const t = userAnswers.temp; const f = userAnswers.flavor;
        if (t === 'cold' && f === 'caramel') recommendedId = 'c6';
        else if (t === 'cold' && f === 'fruity') recommendedId = 'c11';
        else if (t === 'hot' && f === 'coffee') recommendedId = 'h2';
        else if (t === 'hot' && f === 'creamy') recommendedId = 'h7';
        else if (f === 'chocolate') recommendedId = t === 'cold' ? 'c5' : 'h8';
        else if (t === 'surprise') recommendedId = menuData[Math.floor(Math.random() * menuData.length)].id;
        else recommendedId = t === 'cold' ? 'c1' : 'h4';

        const rec = menuData.find(m => m.id === recommendedId);
        
        document.getElementById('quiz-result').innerHTML = `
            <div class="quiz-result-card">
                <h4>The Oracle Suggests</h4>
                <img src="${rec.img}" alt="${rec.name}" onerror="this.src='assets/images/product1.png'">
                <h3>${rec.name}</h3>
                <p>${rec.desc}</p>
                <div class="card-action full-width" style="display:flex; justify-content:space-between; width:100%; align-items:center; border-top:1px solid rgba(255,255,255,0.1); padding-top:1rem;">
                    <span class="card-price">${rec.price} EGP</span>
                    <button class="btn btn-primary add-to-cart-btn magnetic" data-id="${rec.id}" data-name="${rec.name}" data-price="${rec.price}" data-img="${rec.img}">Add to Cart</button>
                </div>
                <button class="btn btn-outline magnetic" style="margin-top:1rem; width:100%; font-size:0.8rem; padding:0.8rem;" onclick="document.getElementById('quiz-intro').classList.add('active'); document.getElementById('quiz-result').classList.remove('active');">Play Again</button>
            </div>
        `;
        showQuizScreen(5);
        attachCartListeners();
    }

    // ----------------------------------------------------------------
    // Checkout Form & Success Modal
    // ----------------------------------------------------------------
    
    // Payment Method Toggle
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    const cardDetails = document.getElementById('card-details');
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if(e.target.value === 'card') {
                cardDetails.style.display = 'block';
                // Add required attribute to card inputs for validation
                cardDetails.querySelectorAll('input').forEach(i => i.setAttribute('required', 'true'));
            } else {
                cardDetails.style.display = 'none';
                cardDetails.querySelectorAll('input').forEach(i => i.removeAttribute('required'));
            }
        });
    });

    const successModal = document.getElementById('success-modal');
    document.getElementById('checkout-form').addEventListener('submit', (e) => {
        e.preventDefault();
        if(cart.length === 0) { showToast("Your cart is empty!"); return; }
        
        successModal.classList.add('active');
        cart = []; saveCart(); updateCartUI(); e.target.reset();
    });

    document.getElementById('close-success').addEventListener('click', () => {
        successModal.classList.remove('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
