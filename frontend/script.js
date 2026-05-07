const API_URL = 'http://localhost:4000/products';

// Theme Toggle
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeBtn.querySelector('.icon').innerText = isDark ? '☀️' : '🌙';
    themeBtn.querySelector('.text').innerText = isDark ? 'Light Mode' : 'Dark Mode';
});

// Fetch and Display Products
async function getProducts() {
    const res = await fetch(API_URL);
    const data = await res.json();
    const list = document.getElementById('product-list');
    list.innerHTML = '';
    data.forEach(item => {
        list.innerHTML += `
            <tr>
                <td>#${item.id}</td>
                <td><strong>${item.name}</strong></td>
                <td>$${item.price}</td>
                <td><button class="del-btn" onclick="removeProduct(${item.id})">Delete</button></td>
            </tr>`;
    });
}

// Delete Logic
async function removeProduct(id) {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if(res.ok) {
        showToast("Item Removed!");
        getProducts();
    }
}

// Add Product Logic (FIXED: Added Price Validation)
document.getElementById('product-form').onsubmit = async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const priceInput = document.getElementById('price').value;
    const price = Number(priceInput);

    // 🛑 VALIDATION: Price check kar rahay hain
    if (price <= 0) {
        showToast("Yar price 0 se bari honi chahiye!");
        return; // Function yahin ruk jayega, backend pe request nahi jayegi
    }

    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ name, price })
        });

        if (res.ok) {
            showToast("Product Added!");
            getProducts();
            e.target.reset();
        } else {
            const err = await res.json();
            showToast(err.message || "Could not add product!");
        }
    } catch (err) {
        showToast("Connection Failed!");
    }
};

function showToast(m) { 
    const t = document.getElementById('toast');
    t.innerText = m; t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

getProducts();