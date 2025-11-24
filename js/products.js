const products = [
    {
        "id": 1,
        "name": "אישי (Personal)",
        "price": 49,
        "description": "דו\"ח אישי מקיף המנתח את דפוסי האישיות, קבלת ההחלטות והתמודדות עם טעויות.",
        "image": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=500&auto=format&fit=crop&q=60"
    },
    {
        "id": 2,
        "name": "זוגי (Couple)",
        "price": 49,
        "description": "ניתוח הדינמיקה הזוגית (בחיים או בעסקים), הבנת הפערים ויצירת שפה משותפת.",
        "image": "https://images.unsplash.com/photo-1521791136064-7985c2718083?w=500&auto=format&fit=crop&q=60"
    },
    {
        "id": 3,
        "name": "צוותי (Team)",
        "price": 99,
        "description": "מיפוי החוזקות והחולשות של הצוות, שיפור התקשורת ומניעת כשלים קבוצתיים.",
        "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60"
    },
    {
        "id": 4,
        "name": "ארגוני (Organizational)",
        "price": 149,
        "description": "ניתוח עומק ברמת הארגון, זיהוי מגמות רוחב וקבלת החלטות מבוססת נתונים.",
        "image": "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500&auto=format&fit=crop&q=60"
    },
    {
        "id": 5,
        "name": "תרגום (Translation)",
        "price": 49,
        "description": "תרגום מקצועי של דוחות MBTI ו-TEM לעברית, כולל התאמה למונחים המקצועיים.",
        "image": "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=500&auto=format&fit=crop&q=60"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('products-grid');
    if (grid) {
        renderProducts(products, grid);
    }
});

function renderProducts(products, container) {
    container.innerHTML = ''; // Clear loading state

    if (!container) return; // Ensure container exists

    container.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">₪${product.price}</p>
                <p>${product.description}</p>
                <button onclick="addToCart(${product.id})" class="btn btn-primary btn-full">הוסף לעגלה</button>
            </div>
        </div>
    `).join('');
}

function addToCart(productId) {
    // Use the global products array directly
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const cart = JSON.parse(localStorage.getItem('tembti_cart') || '[]');
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('tembti_cart', JSON.stringify(cart));

    // Update cart count immediately
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }

    alert('המוצר נוסף לעגלה בהצלחה!');
}
