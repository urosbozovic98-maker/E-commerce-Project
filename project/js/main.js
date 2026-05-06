// ============================================================
// BIG SHOPPING CENTAR – main.js
// ============================================================

const PRODUCT1_NAME  = "Blazer";         // string
const PRODUCT1_PRICE = 11210;            // broj u RSD (≈ $95)
const PRODUCT1_QTY   = 10;              // ceo broj ≥ 0

const PRODUCT2_NAME  = "Retro Jeans";   // string
const PRODUCT2_PRICE = 8260;            // broj u RSD (≈ $70)
const PRODUCT2_QTY   = 5;              // ceo broj ≥ 0

const VAT_RATE    = 0.2;               // 20% PDV
const CURRENCY    = "USD";             // "USD" ili "EUR"
const USD_PER_EUR = 1.16;             // 1 EUR = 1.16 USD

// typeof demonstracija (bar 3 primera)
// typeof PRODUCT1_NAME  → "string"
// typeof PRODUCT1_PRICE → "number"
// typeof PRODUCT1_QTY   → "number"
// typeof VAT_RATE       → "number"
// typeof CURRENCY       → "string"

console.log("typeof PRODUCT1_NAME  :", typeof PRODUCT1_NAME);   // string
console.log("typeof PRODUCT1_PRICE :", typeof PRODUCT1_PRICE);  // number
console.log("typeof VAT_RATE       :", typeof VAT_RATE);         // number



// Umesto jedne promenljive RAW_COUPON, koristimo niz sa 3 validna kupona.
// Svi su zapisani VELIKIM SLOVIMA, bez razmaka – usklađeno sa normalizeCoupon().

const VALID_COUPONS = ["SAVE10", "SAVE15", "FREESHIP"];

console.log("VALID_COUPONS:", VALID_COUPONS);


/**
 * Uklanja razmake i pretvara kupon u velika slova.
 * @param {string} code - sirovi unos kupona
 * @returns {string} normalizovani kupon
 */
function normalizeCoupon(code) {
    // a) ukloniti vodeće i prateće razmake
    let normalized = code.trim();

    // b) prebaciti u velika slova
    normalized = normalized.toUpperCase();

    // c) vratiti modifikovani kupon
    return normalized;
}

// Brzi testovi u konzoli
console.log(normalizeCoupon("  save10  ")); // → "SAVE10"
console.log(normalizeCoupon("Save10"));     // → "SAVE10"
console.log(normalizeCoupon("INVALID"));    // → "INVALID"


/**
 * Proverava da li se normalizovani kupon nalazi u nizu VALID_COUPONS.
 * Koristi FOR petlju za prolazak kroz niz.
 * @param {string} code - već normalizovan kupon (rezultat normalizeCoupon)
 * @returns {boolean} true ako kupon postoji, false ako ne postoji
 */
function isValidCoupon(code) {
    for (let i = 0; i < VALID_COUPONS.length; i++) {
        if (VALID_COUPONS[i] === code) {
            return true;
        }
    }
    return false;
}

// Testovi u konzoli
console.log("isValidCoupon('SAVE10'):", isValidCoupon("SAVE10"));     // → true
console.log("isValidCoupon('SAVE15'):", isValidCoupon("SAVE15"));     // → true
console.log("isValidCoupon('FREESHIP'):", isValidCoupon("FREESHIP")); // → true
console.log("isValidCoupon('INVALID'):", isValidCoupon("INVALID"));   // → false


// ============================================================
// – čita vrednost iz #promo-input
// – normalizuje kupon pozivom normalizeCoupon()
// – proverava validnost pozivom isValidCoupon()
// – prikazuje RAZLIČITE poruke za različite kupone
// ============================================================
/**
 * Čita vrednost iz #promo-input, normalizuje je,
 * proverava da li je kupon važeći i prikazuje odgovarajuću poruku.
 */
function validateAndNotify() {
    // Pronalaženje input polja
    const inputEl = document.getElementById("promo-input");

    if (!inputEl) {
        alert("Polje za kupon nije pronađeno na ovoj stranici.");
        return;
    }

    // Čitanje i normalizacija unosa
    const inputCode      = inputEl.value;
    const normalizedCode = normalizeCoupon(inputCode);

    // Provera da li je kupon važeći
    if (isValidCoupon(normalizedCode)) {
        // Prikazivanje različitih poruka za različite kupone
        if (normalizedCode === "SAVE10") {
            alert("Vaš kupon donosi 10% popusta.");
        } else if (normalizedCode === "SAVE15") {
            alert("Vaš kupon donosi 15% popusta.");
        } else if (normalizedCode === "FREESHIP") {
            alert("Vaš kupon donosi besplatnu dostavu.");
        }
    } else {
        alert("Uneti kupon nije validan. Pokušajte ponovo.");
    }
}



/**
 * Proverava korisničke podatke.
 * – Uklanja razmake (trim)
 * – Case-sensitive poređenje: tačno mora biti "admin" / "admin"
 * @param {string} email
 * @param {string} password
 * @returns {boolean}
 */
function login(email, password) {
    const trimmedEmail    = email.trim();
    const trimmedPassword = password.trim();

    // Kombinovani uslov sa logičkim &&
    return trimmedEmail === "admin" && trimmedPassword === "admin";
}

// Testovi u konzoli
console.log(login("admin",  "admin"));    // → true
console.log(login(" admin ", "admin"));   // → true  (trim)
console.log(login("Admin",  "admin"));   // → false (case-sensitive)
console.log(login("admin",  " ADMIN ")); // → false
console.log(login("",       ""));         // → false


/**
 * Čita email i password iz forme na login stranici,
 * poziva login() i prikazuje odgovarajuću poruku.
 */
function handleLogin() {
    const emailEl    = document.getElementById("login-email");
    const passwordEl = document.getElementById("login-password");

    if (!emailEl || !passwordEl) return;

    const email    = emailEl.value;
    const password = passwordEl.value;

    const result = login(email, password);

    console.log("login(\"" + email.trim() + "\", \"" + password.trim() + "\") →", result);

    if (result) {
        alert("Uspešno ste se prijavili! Dobrodošli, admin.");
    } else {
        alert("Pogrešan email ili lozinka. Pokušajte ponovo.");
    }
}


let iznos = 0; // globalni ukupni iznos u $

/**
 * Dodaje cenu proizvoda na globalni iznos kupovine.
 * @param {number} cena - cena proizvoda u $
 */
function dodajNaIznos(cena) {
    iznos += cena;
    console.log(`Dodato $${cena}. Ukupno: $${iznos}`);
}

// Demonstracija sa 3 poziva
dodajNaIznos(95);  // Blazer        → Ukupno: $95
dodajNaIznos(55);  // Knit Sweater  → Ukupno: $150
dodajNaIznos(32);  // Blouse        → Ukupno: $182


/**
 * Prikazuje alert sa trenutnim ukupnim iznosom porudžbine.
 */
function openCart() {
    alert(`Ukupan iznos vaše korpe: $${iznos}`);
}


// ============================================================
// – sadrži 10 proizvoda sa name, price i qty
// ============================================================

const allProducts = [
    { name: "Blazer",              price: 95,  qty: 10 },
    { name: "Retro Jeans",         price: 70,  qty: 5  },
    { name: "Chunky Knit Sweater", price: 55,  qty: 20 },
    { name: "Denim Shirt",         price: 34,  qty: 3  },
    { name: "Belted Coat",         price: 95,  qty: 15 },
    { name: "Mesh Sleeve Blouse",  price: 32,  qty: 8  },
    { name: "Elegant Trousers",    price: 28,  qty: 2  },
    { name: "High Waist Trousers", price: 30,  qty: 12 },
    { name: "Midi Coat",           price: 105, qty: 7  },
    { name: "Knit Sweater Vest",   price: 60,  qty: 18 }
];

console.log("allProducts:", allProducts);


// ============================================================
// – Za svaki proizvod računa price * qty
// – Sabira sve vrednosti u totalValue
// – Ispisuje rezultat u konzoli
// ============================================================
/**
 * Izračunava ukupnu vrednost svih proizvoda na lageru.
 * Za svaki proizvod množi cenu sa količinom i sabira u totalValue.
 */
function calculateStockValue() {
    let totalValue = 0;

    for (let i = 0; i < allProducts.length; i++) {
        let productValue = allProducts[i].price * allProducts[i].qty;
        totalValue += productValue;
    }

    console.log("Ukupna vrednost lagera: " + totalValue + " USD");
    return totalValue;
}

// Poziv funkcije – ispisuje ukupnu vrednost u konzoli
calculateStockValue();


// ============================================================
// – Filtrira proizvode kod kojih je količina manja od 10
// – Ispisuje rezultat u konzoli
// ============================================================

const lowStock = [];

for (let i = 0; i < allProducts.length; i++) {
    if (allProducts[i].qty < 10) {
        lowStock.push(allProducts[i]);
    }
}

console.log("Proizvodi sa niskim zalihama (qty < 10):", lowStock);


// ============================================================
// – Case-insensitive pretraga (koristi toLowerCase i trim)
// – Vraća pronađeni objekat ili null
// ============================================================
/**
 * Pretražuje niz proizvoda po nazivu (case-insensitive).
 * @param {Array} list - niz objekata proizvoda
 * @param {string} searchName - naziv proizvoda za pretragu
 * @returns {Object|null} pronađeni proizvod ili null
 */
function findProductByName(list, searchName) {
    // Normalizujemo pretragu na mala slova i uklanjamo razmake
    let normalizedSearch = searchName.trim().toLowerCase();

    for (let i = 0; i < list.length; i++) {
        let normalizedName = list[i].name.trim().toLowerCase();

        if (normalizedName === normalizedSearch) {
            return list[i];
        }
    }

    // Ako proizvod nije pronađen, vraćamo null
    return null;
}

// Testovi u konzoli
console.log("Pretraga 'blazer':", findProductByName(allProducts, "blazer"));
// → { name: "Blazer", price: 95, qty: 10 }

console.log("Pretraga 'DENIM SHIRT':", findProductByName(allProducts, "DENIM SHIRT"));
// → { name: "Denim Shirt", price: 34, qty: 3 }

console.log("Pretraga '  Midi Coat  ':", findProductByName(allProducts, "  Midi Coat  "));
// → { name: "Midi Coat", price: 105, qty: 7 }

console.log("Pretraga 'Nepostojeci':", findProductByName(allProducts, "Nepostojeci"));
// → null


/**
 * Prikazuje sve proizvode iz allProducts u HTML tabeli
 * i izračunava ukupnu vrednost lagera.
 * Poziva se klikom na dugme na product.html stranici.
 */
function displayAllProducts() {
    const tableBody = document.getElementById("all-products-body");
    const totalCell = document.getElementById("total-stock-value");

    // Ako elementi ne postoje na ovoj stranici, prekini
    if (!tableBody || !totalCell) {
        console.log("Tabela za proizvode nije pronađena na ovoj stranici.");
        return;
    }

    // Očisti prethodne redove
    tableBody.innerHTML = "";

    let totalValue = 0;

    for (let i = 0; i < allProducts.length; i++) {
        let product = allProducts[i];
        let value   = product.price * product.qty;
        totalValue += value;

        // Određivanje klase za qty (crveno ako < 10, zeleno ako >= 10)
        let qtyClass = product.qty < 10 ? "qty-low" : "qty-ok";

        // Kreiranje reda tabele
        let row = document.createElement("tr");
        row.innerHTML =
            "<td>" + (i + 1) + "</td>" +
            "<td><strong>" + product.name + "</strong></td>" +
            "<td>$" + product.price + "</td>" +
            "<td class='" + qtyClass + "'>" + product.qty + "</td>" +
            "<td><strong>$" + value + "</strong></td>";

        tableBody.appendChild(row);
    }

    // Prikaz ukupne vrednosti lagera
    totalCell.innerHTML = "<strong>$" + totalValue + "</strong>";

    console.log("Ukupna vrednost lagera: " + totalValue + " USD");
}

/**
 * Prikazuje proizvode sa niskim zalihama (qty < 10) u HTML tabeli.
 * Koristi niz lowStock koji je već formiran iznad.
 * Poziva se klikom na dugme na product.html stranici.
 */
function displayLowStock() {
    const tableBody = document.getElementById("low-stock-body");

    if (!tableBody) {
        console.log("Tabela za low stock nije pronađena na ovoj stranici.");
        return;
    }

    // Očisti prethodne redove
    tableBody.innerHTML = "";

    if (lowStock.length === 0) {
        let row = document.createElement("tr");
        row.innerHTML = "<td colspan='4' style='text-align:center;'>Svi proizvodi imaju dovoljno zaliha.</td>";
        tableBody.appendChild(row);
        return;
    }

    for (let i = 0; i < lowStock.length; i++) {
        let product = lowStock[i];

        let row = document.createElement("tr");
        row.innerHTML =
            "<td>" + (i + 1) + "</td>" +
            "<td><strong>" + product.name + "</strong></td>" +
            "<td>$" + product.price + "</td>" +
            "<td class='qty-low'>" + product.qty + "</td>";

        tableBody.appendChild(row);
    }

    console.log("Prikazano " + lowStock.length + " proizvoda sa niskim zalihama.");
}

/**
 * Čita naziv iz #search-product-input, poziva findProductByName
 * i prikazuje rezultat u #search-result div-u.
 * Poziva se klikom na dugme za pretragu na product.html stranici.
 */
function searchProduct() {
    const searchInput = document.getElementById("search-product-input");
    const resultDiv   = document.getElementById("search-result");

    if (!searchInput || !resultDiv) {
        console.log("Elementi za pretragu nisu pronađeni na ovoj stranici.");
        return;
    }

    let searchName = searchInput.value;

    // Provera da li je polje prazno
    if (searchName.trim() === "") {
        resultDiv.innerHTML = "<div class='search-result-card not-found'>Molimo unesite naziv proizvoda.</div>";
        return;
    }

    // Poziv funkcije findProductByName
    let found = findProductByName(allProducts, searchName);

    if (found !== null) {
        // Proizvod je pronađen – prikaz kartice sa detaljima
        let qtyClass = found.qty < 10 ? "qty-low" : "qty-ok";

        resultDiv.innerHTML =
            "<div class='search-result-card'>" +
                "<div class='result-detail'>" +
                    "<span class='result-name'>" + found.name + "</span>" +
                    "<span class='result-meta'>Na lageru: <span class='" + qtyClass + "'>" + found.qty + " komada</span></span>" +
                "</div>" +
                "<div class='result-price'>$" + found.price + "</div>" +
            "</div>";

        console.log("Pronađen proizvod:", found);
    } else {
        // Proizvod nije pronađen
        resultDiv.innerHTML = "<div class='search-result-card not-found'>Proizvod \"" + searchName.trim() + "\" nije pronađen.</div>";
        console.log("Proizvod '" + searchName.trim() + "' nije pronađen → null");
    }
}