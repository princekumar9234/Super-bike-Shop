document.addEventListener('DOMContentLoaded', () => {
    // --- Configuration & Data ---
    const bikeData = [
        { name: "Panigale V4 S", brand: "Ducati", year: 2024, price: "$28,900", hp: "214", cc: "1103", speed: "186", img: "images/bike1.jpg", badge: "IN STOCK" },
        { name: "S1000RR M", brand: "BMW", year: 2024, price: "$32,500", hp: "205", cc: "999", speed: "188", img: "images/bike2.jpg", badge: "LIMITED" },
        { name: "R1M Carbon", brand: "Yamaha", year: 2023, price: "$26,200", hp: "198", cc: "998", speed: "186", img: "images/bike3.jpg", badge: "PREMIUM" },
        { name: "RSV4 Factory", brand: "Aprilia", year: 2024, price: "$25,999", hp: "217", cc: "1099", speed: "191", img: "images/bike4.jpg", badge: "NEW" },
        { name: "Ninja H2 Carbon", brand: "Kawasaki", year: 2024, price: "$35,000", hp: "228", cc: "998", speed: "200+", img: "images/bike5.jpg", badge: "TRACK SPEC" },
        { name: "CBR1000RR-R SP", brand: "Honda", year: 2024, price: "$28,500", hp: "215", cc: "999", speed: "186", img: "images/bike6.jpg", badge: "HRC" },
        { name: "Superveloce 800", brand: "MV Agusta", year: 2023, price: "$24,500", hp: "147", cc: "798", speed: "149", img: "images/bike7.jpg", badge: "RARE" },
        { name: "Hayabusa Gen 3", brand: "Suzuki", year: 2024, price: "$19,500", hp: "190", cc: "1340", speed: "186", img: "images/bike8.jpg", badge: "ICON" },
        { name: "Daytona Moto2 765", brand: "Triumph", year: 2022, price: "$17,500", hp: "128", cc: "765", speed: "160", img: "images/bike9.jpg", badge: "SPECIAL" },
        { name: "1290 Super Duke R", brand: "KTM", year: 2023, price: "$19,900", hp: "180", cc: "1301", speed: "180", img: "images/bike10.jpg", badge: "TORQUE" },
        // Generating 40 more entries for a total of 50, cycling through the local images
        ...Array.from({ length: 40 }, (_, i) => {
            const models = ["Streetfighter V4", "M1000RR", "MT-10 SP", "Z H2 SE", "Tuono V4", "Brutale 1000", "ZX-10R", "RS 660", "GSX-R1000R", "Katana"];
            const brands = ["Ducati", "BMW", "Yamaha", "Kawasaki", "Aprilia", "MV Agusta", "Kawasaki", "Aprilia", "Suzuki", "Suzuki"];
            const idx = i % models.length;
            const imgNum = (i % 10) + 1; // Cycle through images/bike1.jpg to images/bike10.jpg
            return {
                name: models[idx] + " Edition " + (Math.floor(i / 10) + 1),
                brand: brands[idx],
                year: 2024 - (i % 3),
                price: "$" + (15000 + (Math.random() * 20000)).toLocaleString(undefined, { maximumFractionDigits: 0 }),
                hp: 120 + (idx * 10),
                cc: 600 + (idx * 50),
                speed: 150 + (idx * 5),
                img: `images/bike${imgNum}.jpg`,
                badge: i % 5 === 0 ? "POPULAR" : "AVAILABLE"
            };
        })
    ];

    // --- Rendering Logic ---
    const grid = document.getElementById('bike-grid');
    
    function renderBikes(bikes) {
        if (!grid) return;
        grid.innerHTML = bikes.map((bike, index) => {
            return `
            <div class="bike-card fade-in" style="animation-delay: ${Math.min(index * 0.05, 0.8)}s">
                <div class="image-container">
                    <img src="${bike.img}" 
                         alt="${bike.name}" 
                         loading="lazy" 
                         onerror="this.src='https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop';">
                    <div class="card-overlay">
                        <span class="stock-badge">${bike.badge}</span>
                    </div>
                </div>
                <div class="card-body">
                    <div class="flex justify-between items-center mb-2">
                        <h3 class="card-title">${bike.name}</h3>
                        <span class="card-price">${bike.price}</span>
                    </div>
                    <p class="card-info">${bike.year} • ${bike.brand} • Ready</p>
                    <div class="spec-grid">
                        <div class="spec-item">
                            <div class="spec-label">Power</div>
                            <div class="spec-value">${bike.hp} HP</div>
                        </div>
                        <div class="spec-item" style="border-left: 1px solid var(--zinc-800);">
                            <div class="spec-label">Engine</div>
                            <div class="spec-value">${bike.cc} cc</div>
                        </div>
                        <div class="spec-item" style="border-left: 1px solid var(--zinc-800);">
                            <div class="spec-label">Speed</div>
                            <div class="spec-value">${bike.speed} mph</div>
                        </div>
                    </div>
                    <button class="view-btn">View Configuration</button>
                </div>
            </div>
        `}).join('');
    }

    renderBikes(bikeData);

    // --- Search Functionality ---
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = bikeData.filter(bike => 
                bike.name.toLowerCase().includes(term) || 
                bike.brand.toLowerCase().includes(term)
            );
            renderBikes(filtered);
        });
    }

    // --- UI Interactions ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 50) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');
        }
    });

    const menuBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('hidden');
            mobileMenu.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeBtn && mobileMenu) {
        closeBtn.addEventListener('click', () => {
            mobileMenu.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
