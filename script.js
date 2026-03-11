// 1. Деректер массиві (30 нысан)
const movies = [
    { id: 1, name: "Inception", category: "Sci-Fi", price: 2500, image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400", trailer: "d5nfZq7v18s", description: "Түс ішіндегі түс туралы Кристофер Ноланның шедеврі." },
    { id: 2, name: "The Dark Knight", category: "Action", price: 3000, image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400", trailer: "EXeTwQWrcwY", description: "Готэм қаласының қорғаушысы мен Джокердің текетіресі." },
    { id: 3, name: "Interstellar", category: "Sci-Fi", price: 2800, image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400", trailer: "zSWdZVtXT7E", description: "Адамзатты құтқару үшін ғарышқа саяхат." },
    { id: 4, name: "The Lion King", category: "Animation", price: 2000, image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400", trailer: "7TAVV8qnNQ4", description: "Симба есімді арыстанның патшалық жолы." },
    { id: 5, name: "Parasite", category: "Drama", price: 2200, image: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400", trailer: "5xH0HfJH66M", description: "Оңтүстік Кореяның әлеуметтік теңсіздік туралы триллері." },
    { id: 6, name: "Spider-Man", category: "Action", price: 3500, image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400", trailer: "JfVOs4VSpmA", description: "Мультиәлемдер тоғысқан кездегі Питер Паркердің хикаясы." },
    { id: 7, name: "Avatar", category: "Sci-Fi", price: 4000, image: "https://images.unsplash.com/photo-1464802686167-b939a6910659?w=400", trailer: "d9MyW72ELq0", description: "Пандора әлеміндегі су асты шытырман оқиғалары." },
    { id: 8, name: "Toy Story", category: "Animation", price: 1800, image: "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=400", trailer: "wmiIUN-7qhE", description: "Ойыншықтардың жаңа достармен кездесуі." },
    { id: 9, name: "Joker", category: "Drama", price: 2400, image: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=400", trailer: "zAGVQLHvwOY", description: "Артур Флектің қалай Жокерге айналғаны туралы оқиға." },
    { id: 10, name: "The Matrix", category: "Sci-Fi", price: 2100, image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400", trailer: "vKQi3bBA1y8", description: "Шындық пен виртуальды әлем арасындағы таңдау." }
];

// Массивті 30-ға дейін толықтыру (мысал үшін)
for (let i = 11; i <= 30; i++) {
    movies.push({
        id: i,
        name: `Кино туынды №${i}`,
        category: ["Action", "Sci-Fi", "Drama", "Animation"][Math.floor(Math.random() * 4)],
        price: 1500 + (i * 50),
        image: `https://picsum.photos/seed/${i}/400/600`,
        trailer: "dQw4w9WgXcQ",
        description: "Бұл — фильмнің сипаттамасы. Пайдаланушыға қызықты ақпарат беретін мәтін осы жерде болады."
    });
}

let cart = [];

// 2. Іске қосу және Тіркелу
function login() {
    const name = document.getElementById('usernameInput').value;
    if (!name) return showToast("Атыңызды жазыңыз!");
    document.getElementById('authScreen').style.display = 'none';
    document.getElementById('userNameDisplay').textContent = `Сәлем, ${name}!`;
    renderMovies(movies);
}

// 3. Динамикалық рендеринг
function renderMovies(data) {
    const grid = document.getElementById('movieGrid');
    grid.innerHTML = data.map(m => `
        <div class="group cursor-pointer" onclick="openModal(${m.id})">
            <div class="relative overflow-hidden rounded-2xl aspect-[2/3] bg-gray-200 dark:bg-gray-800">
                <img src="${m.image}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                    <button class="bg-primary text-white py-2 rounded-lg font-bold text-sm">Көру</button>
                </div>
            </div>
            <h3 class="mt-3 font-bold text-sm truncate">${m.name}</h3>
            <p class="text-xs text-gray-500">${m.category} • ${m.price} ₸</p>
        </div>
    `).join('');
}

// 4. Іздеу және Фильтр
document.getElementById('searchInput').addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase();
    const filtered = movies.filter(m => m.name.toLowerCase().includes(val));
    renderMovies(filtered);
});

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.className = 'filter-btn px-6 py-2 rounded-full bg-gray-100 dark:bg-gray-800');
        btn.className = 'filter-btn px-6 py-2 rounded-full bg-primary text-white';
        const cat = btn.dataset.category;
        renderMovies(cat === 'all' ? movies : movies.filter(m => m.category === cat));
    });
});

// 5. Модаль және Трейлер
function openModal(id) {
    const m = movies.find(x => x.id === id);
    const content = document.getElementById('modalContent');
    content.innerHTML = `
        <div class="w-full md:w-3/5 bg-black aspect-video md:aspect-auto">
            <iframe class="w-full h-full" src="https://www.youtube.com/embed/${m.trailer}?autoplay=1" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
        </div>
        <div class="p-8 md:w-2/5 flex flex-col justify-between">
            <div>
                <span class="bg-primary/10 text-primary px-3 py-1 rounded text-xs font-bold uppercase">${m.category}</span>
                <h2 class="text-3xl font-bold mt-4">${m.name}</h2>
                <p class="mt-4 text-gray-500 text-sm leading-relaxed">${m.description}</p>
            </div>
            <div class="mt-8 flex items-center justify-between">
                <span class="text-2xl font-black">${m.price} ₸</span>
                <button onclick="addToCart(${m.id})" class="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-primary/30 transition">Себетке</button>
            </div>
        </div>
    `;
    document.getElementById('movieModal').classList.remove('hidden');
}

function closeModal() { document.getElementById('movieModal').classList.add('hidden'); }

// 6. Себет (Cart) Логикасы
function toggleCart() { document.getElementById('cartPanel').classList.toggle('translate-x-full'); }

function addToCart(id) {
    const movie = movies.find(m => m.id === id);
    cart.push(movie);
    updateCart();
    showToast("Себетке қосылды!");
}

function updateCart() {
    document.getElementById('cartCount').textContent = cart.length;
    const list = document.getElementById('cartItems');
    list.innerHTML = cart.map((item, idx) => `
        <div class="flex items-center gap-4 bg-gray-50 dark:bg-gray-700 p-3 rounded-xl">
            <img src="${item.image}" class="w-12 h-16 object-cover rounded-lg">
            <div class="flex-1">
                <h4 class="text-sm font-bold truncate">${item.name}</h4>
                <p class="text-xs text-primary">${item.price} ₸</p>
            </div>
            <button onclick="removeFromCart(${idx})" class="text-gray-400 hover:text-red-500"><i class="fas fa-trash text-xs"></i></button>
        </div>
    `).join('');
    const total = cart.reduce((sum, i) => sum + i.price, 0);
    document.getElementById('cartTotal').textContent = `${total} ₸`;
}

function removeFromCart(idx) {
    cart.splice(idx, 1);
    updateCart();
}

// 7. Төлем (Checkout)
function openCheckout() {
    if (cart.length === 0) return showToast("Себет бос!");
    const list = document.getElementById('checkoutList');
    list.innerHTML = cart.map(i => `<div class="flex justify-between text-sm border-b dark:border-gray-700 pb-2"><span>${i.name}</span><b>${i.price} ₸</b></div>`).join('');
    document.getElementById('checkoutModal').classList.remove('hidden');
}

function closeCheckout() { document.getElementById('checkoutModal').classList.add('hidden'); }

function confirmPayment() {
    const btn = document.getElementById('payBtn');
    btn.innerHTML = `<i class="fas fa-spinner animate-spin"></i> Төлем жасалуда...`;
    setTimeout(() => {
        showToast("Сәтті! Билеттер дайын.");
        cart = [];
        updateCart();
        closeCheckout();
        toggleCart();
        btn.innerHTML = "Сатып алу";
    }, 2000);
}

// 8. Theme Switch & Toast
document.getElementById('themeToggle').addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
});

function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.remove('opacity-0');
    t.classList.add('opacity-100', '-translate-y-4');
    setTimeout(() => {
        t.classList.add('opacity-0');
        t.classList.remove('opacity-100', '-translate-y-4');
    }, 3000);
}