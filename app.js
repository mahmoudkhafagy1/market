import { store } from './js/store.js';

// Simple Toast System
window.showToast = (message, type = 'info') => {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// Views
const HomeView = () => {
    const categories = store.categories;
    const products = store.products;

    let html = `
        <div class="space-y-12">
            <!-- Hero -->
            <div class="relative bg-gradient-to-r from-primary to-secondary rounded-3xl overflow-hidden shadow-2xl">
                <div class="absolute inset-0 bg-black/20"></div>
                <div class="relative z-10 px-8 py-16 md:py-24 text-center text-white">
                    <h1 class="text-4xl md:text-6xl font-bold mb-6">مرحباً بك في متجرنا</h1>
                    <p class="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto">تسوق أحدث المنتجات بأفضل الأسعار وبجودة لا مثيل لها</p>
                </div>
            </div>
            
            <!-- Products -->
            <div>
                <h2 class="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                    <i data-lucide="shopping-bag" class="text-primary"></i> أحدث المنتجات
                </h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    `;

    products.forEach(product => {
        html += `
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div class="relative overflow-hidden aspect-square">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500">
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-bold text-gray-900 mb-2">${product.name}</h3>
                    <p class="text-gray-500 mb-4 line-clamp-2">${product.description}</p>
                    <div class="flex items-center justify-between">
                        <span class="text-2xl font-bold text-primary">${product.price} ر.س</span>
                        <button onclick="window.addToCart('${product.id}')" class="bg-gray-900 text-white p-3 rounded-xl hover:bg-primary transition-colors">
                            <i data-lucide="shopping-cart"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    html += `</div></div></div>`;
    return html;
};

const CartView = () => {
    const cart = store.cart;
    let html = `<h2 class="text-3xl font-bold mb-8">سلة المشتريات</h2>`;

    if (cart.length === 0) {
        html += `
            <div class="text-center py-16 bg-white rounded-3xl shadow-sm">
                <i data-lucide="shopping-cart" class="w-24 h-24 text-gray-300 mx-auto mb-6"></i>
                <h3 class="text-2xl font-bold text-gray-900 mb-4">السلة فارغة</h3>
                <button onclick="router.navigate('/')" class="text-primary font-bold hover:underline">العودة للتسوق</button>
            </div>
        `;
    } else {
        html += `<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2 space-y-4">`;
        
        cart.forEach(item => {
            html += `
                <div class="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4">
                    <img src="${item.image}" class="w-24 h-24 object-cover rounded-xl">
                    <div class="flex-grow">
                        <h3 class="font-bold text-lg">${item.name}</h3>
                        <p class="text-primary font-bold">${item.price} ر.س</p>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="flex items-center bg-gray-100 rounded-lg p-1">
                            <button onclick="window.updateCart('${item.id}', ${item.quantity - 1})" class="p-1 hover:bg-white rounded shadow-sm transition"><i data-lucide="minus" class="w-4 h-4"></i></button>
                            <span class="w-8 text-center font-bold">${item.quantity}</span>
                            <button onclick="window.updateCart('${item.id}', ${item.quantity + 1})" class="p-1 hover:bg-white rounded shadow-sm transition"><i data-lucide="plus" class="w-4 h-4"></i></button>
                        </div>
                        <button onclick="window.removeFromCart('${item.id}')" class="text-red-500 p-2 hover:bg-red-50 rounded-xl transition"><i data-lucide="trash-2"></i></button>
                    </div>
                </div>
            `;
        });

        html += `</div>
            <div class="bg-white p-6 rounded-3xl shadow-sm h-fit sticky top-24">
                <h3 class="text-xl font-bold mb-6">ملخص الطلب</h3>
                <div class="space-y-4 text-gray-600 mb-6">
                    <div class="flex justify-between"><span>المجموع:</span><span class="font-bold">${store.getCartTotal() - store.shippingFee} ر.س</span></div>
                    <div class="flex justify-between"><span>رسوم الشحن:</span><span class="font-bold">${store.shippingFee} ر.س</span></div>
                    <hr class="border-gray-100">
                    <div class="flex justify-between text-lg text-gray-900"><span class="font-bold">الإجمالي:</span><span class="font-bold text-primary">${store.getCartTotal()} ر.س</span></div>
                </div>
                <button onclick="router.navigate('/checkout')" class="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition">إتمام الطلب</button>
            </div>
        </div>`;
    }
    return html;
};

const CheckoutView = () => {
    return `
        <div class="max-w-2xl mx-auto">
            <h2 class="text-3xl font-bold mb-8">إتمام الطلب</h2>
            <div class="bg-white p-8 rounded-3xl shadow-sm">
                <form id="checkout-form" class="space-y-6">
                    <div>
                        <label class="block text-gray-700 font-bold mb-2">الاسم الكامل</label>
                        <input type="text" id="cust-name" required class="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary">
                    </div>
                    <div>
                        <label class="block text-gray-700 font-bold mb-2">رقم الجوال</label>
                        <input type="tel" id="cust-phone" required class="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary">
                    </div>
                    <div>
                        <label class="block text-gray-700 font-bold mb-2">العنوان بالتفصيل</label>
                        <textarea id="cust-address" required class="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary" rows="3"></textarea>
                    </div>
                    <button type="submit" class="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition">تأكيد الطلب</button>
                </form>
            </div>
        </div>
    `;
};

const AdminLoginView = () => {
    return `
        <div class="max-w-md mx-auto mt-12">
            <div class="bg-white p-8 rounded-3xl shadow-xl text-center border border-gray-100">
                <div class="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full mb-6">
                    <i data-lucide="shield" class="w-8 h-8"></i>
                </div>
                <h1 class="text-3xl font-bold mb-2">لوحة التحكم</h1>
                <p class="text-gray-500 mb-8">يرجى إدخال كلمة المرور (admin123)</p>
                <form id="admin-login-form" class="space-y-6">
                    <input type="password" id="admin-password" placeholder="كلمة المرور" class="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-primary text-center" dir="ltr">
                    <button type="submit" class="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-black transition">دخول</button>
                </form>
            </div>
        </div>
    `;
};

const AdminDashboardView = () => {
    if (localStorage.getItem('admin_logged_in') !== 'true') {
        setTimeout(() => router.navigate('/admin-login'), 0);
        return `<div>جاري التحويل...</div>`;
    }
    
    let html = `
        <div class="space-y-8">
            <div class="flex justify-between items-center">
                <h1 class="text-3xl font-bold">لوحة التحكم</h1>
                <button onclick="window.logoutAdmin()" class="text-red-500 font-bold hover:underline">تسجيل الخروج</button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 class="text-xl font-bold mb-4">المنتجات</h3>
                    <p class="text-4xl font-black text-primary">${store.products.length}</p>
                </div>
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 class="text-xl font-bold mb-4">الطلبات</h3>
                    <p class="text-4xl font-black text-secondary">${store.orders.length}</p>
                </div>
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 class="text-xl font-bold mb-4">الأقسام</h3>
                    <p class="text-4xl font-black text-green-500">${store.categories.length}</p>
                </div>
            </div>
        </div>
    `;
    return html;
};

// Router
class Router {
    constructor() {
        this.routes = {
            '/': HomeView,
            '/cart': CartView,
            '/checkout': CheckoutView,
            '/admin-login': AdminLoginView,
            '/admin': AdminDashboardView
        };
        window.addEventListener('hashchange', () => this.render());
    }

    navigate(path) {
        window.location.hash = path;
    }

    render() {
        const path = window.location.hash.replace('#', '') || '/';
        const app = document.getElementById('app');
        const view = this.routes[path] || HomeView;
        app.innerHTML = view();
        this.attachEvents(path);
        
        // Re-initialize Lucide Icons for new content
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    attachEvents(path) {
        if (path === '/checkout') {
            const form = document.getElementById('checkout-form');
            if (form) {
                form.onsubmit = async (e) => {
                    e.preventDefault();
                    const info = {
                        fullName: document.getElementById('cust-name').value,
                        phone1: document.getElementById('cust-phone').value,
                        address: document.getElementById('cust-address').value
                    };
                    await store.createOrder(info);
                    window.showToast('تم إرسال الطلب بنجاح', 'success');
                    this.navigate('/');
                };
            }
        }
        if (path === '/admin-login') {
            const form = document.getElementById('admin-login-form');
            if (form) {
                form.onsubmit = (e) => {
                    e.preventDefault();
                    if (document.getElementById('admin-password').value === 'admin123') {
                        localStorage.setItem('admin_logged_in', 'true');
                        this.navigate('/admin');
                    } else {
                        window.showToast('كلمة المرور خاطئة', 'error');
                    }
                };
            }
        }
    }
}

const router = new Router();
window.router = router;

// Global Actions for inline HTML onclicks
window.addToCart = (id) => {
    const product = store.products.find(p => p.id === id);
    if (product) store.addToCart(product);
};

window.updateCart = (id, q) => {
    store.updateCartQuantity(id, q);
};

window.removeFromCart = (id) => {
    store.removeFromCart(id);
};

window.logoutAdmin = () => {
    localStorage.removeItem('admin_logged_in');
    router.navigate('/admin-login');
};

// Start
store.subscribe(() => {
    router.render();
});
router.render();
