const DATA_URL = "data/products.json";
const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = Array.from(document.querySelectorAll("[data-filter]"));

let products = [];
let activeCategory = "Semua";

function setStatus(state, message) {
    catalogStatus.className = "produk-status";
    if (state) catalogStatus.classList.add(state);
    catalogStatus.textContent = message;
}

function formatRupiah(value) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(value);
}

function statusStok(stock) {
    if (stock <= 0) return { label: "Habis", className: "empty" };
    if (stock <= 5) return { label: "Stok terbatas", className: "warning" };
    return { label: "Tersedia", className: "" };
}

function isProductList(value) {
    return Array.isArray(value) && value.every((product) =>
        product !== null
        && typeof product === "object"
        && typeof product.id === "string"
        && typeof product.name === "string"
        && typeof product.category === "string"
        && typeof product.price === "number"
        && Number.isFinite(product.price)
        && typeof product.stock === "number"
        && Number.isFinite(product.stock)
        && typeof product.featured === "boolean"
        && typeof product.description === "string"
    );
}

function buatElemenProduk(product) {
    const card = document.createElement("article");
    card.classList.add("js-product-card");
    card.dataset.productId = product.id;

    if (product.featured) {
        const badge = document.createElement("span");
        badge.classList.add("product-badge");
        badge.textContent = "Favorit";
        card.append(badge);
    }

    const title = document.createElement("h3");
    title.textContent = product.name;

    const category = document.createElement("p");
    category.classList.add("category-note");
    category.textContent = product.category;

    const description = document.createElement("p");
    description.textContent = product.description;

    const price = document.createElement("p");
    price.classList.add("price");
    price.textContent = formatRupiah(product.price);

    const stockInfo = statusStok(product.stock);
    const stock = document.createElement("span");
    stock.classList.add("stock-badge");
    if (stockInfo.className) stock.classList.add(stockInfo.className);
    stock.textContent = stockInfo.label;

    const actions = document.createElement("div");
    actions.classList.add("card-actions");

    const contactLink = document.createElement("a");
    contactLink.classList.add("button");
    contactLink.href = "kontak.html";
    contactLink.textContent = "Tanya produk";

    const priceLink = document.createElement("a");
    priceLink.href = "#harga-title";
    priceLink.textContent = "Lihat harga";

    const hideButton = document.createElement("button");
    hideButton.classList.add("hide-product-button");
    hideButton.type = "button";
    hideButton.textContent = "Sembunyikan sementara";
    hideButton.addEventListener("click", () => {
        card.remove();
        produkRingkasan.textContent = "Satu kartu disembunyikan sementara. Pilih filter untuk menampilkannya kembali.";
    });

    actions.append(contactLink, priceLink, hideButton);
    card.append(title, category, description, price, stock, actions);
    return card;
}

function renderProducts(category = activeCategory) {
    activeCategory = category;
    const visibleProducts = category === "Semua"
        ? products
        : products.filter((product) => product.category === category);

    produkGrid.replaceChildren();

    if (visibleProducts.length === 0) {
        const empty = document.createElement("p");
        empty.classList.add("empty-state");
        empty.textContent = products.length === 0
            ? "Belum ada produk pada data JSON."
            : `Belum ada produk pada kategori ${category}.`;
        produkGrid.append(empty);
        produkRingkasan.textContent = "0 produk ditampilkan.";
        setStatus("empty", empty.textContent);
        return;
    }

    visibleProducts.forEach((product) => {
        produkGrid.append(buatElemenProduk(product));
    });
    produkRingkasan.textContent = `${visibleProducts.length} produk ditampilkan.`;
    setStatus("success", `${visibleProducts.length} produk berhasil dimuat.`);
}

function setFilterButtonsDisabled(disabled) {
    tombolFilter.forEach((button) => {
        button.disabled = disabled;
    });
}

async function loadProducts() {
    setStatus("loading", "Memuat data produk...");
    produkGrid.replaceChildren();
    produkRingkasan.textContent = "Menunggu data produk.";
    produkUnggulan.textContent = "Produk unggulan akan muncul setelah data dimuat.";
    setFilterButtonsDisabled(true);

    try {
        const response = await fetch(DATA_URL);
        if (!response.ok) {
            throw new Error(`HTTP status ${response.status}`);
        }

        const data = await response.json();
        if (!isProductList(data)) {
            throw new Error("Struktur data produk tidak valid.");
        }

        products = data;
        const featured = products.find((product) => product.featured);
        produkUnggulan.textContent = featured
            ? `Produk unggulan: ${featured.name}`
            : "Belum ada produk unggulan.";
        setFilterButtonsDisabled(false);
        renderProducts();
    } catch (error) {
        produkGrid.replaceChildren();
        produkRingkasan.textContent = "Produk tidak dapat ditampilkan.";
        produkUnggulan.textContent = "Produk unggulan tidak tersedia.";
        setStatus("error", `Gagal memuat produk: ${error.message}`);
    }
}

tombolFilter.forEach((button) => {
    button.addEventListener("click", () => {
        const category = button.dataset.filter;
        if (!category) return;

        activeCategory = category;
        tombolFilter.forEach((item) => {
            const isActive = item === button;
            item.classList.toggle("is-active", isActive);
            item.setAttribute("aria-pressed", String(isActive));
        });
        renderProducts(category);
    });
});

loadProducts();
