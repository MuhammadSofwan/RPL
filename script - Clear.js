//1. Pelanggaran: Magic Strings (Konfigurasi URL & Halaman)
//Lokasi Asli: Baris 19 dan 48-51.

//Kode Perbaikan:
// Tambahkan di paling atas (Baris 1+)
const CONFIG = {
    API: {
        PRODUCTS: `${BASE_API_URL}/get_products.php`,
        REVIEWS: `${BASE_API_URL}/get_reviews.php`
    },
    PAGES: {
        REVIEW: 'halamanreview.html',
        BOOKING: 'halamanpemesanan.html'
    }
};

// Baris 19 (Perbaikan)
const response = await fetch(CONFIG.API.PRODUCTS, { headers: getHeaders() });


//2. Pelanggaran: Deep Nesting (Struktur IF Bersarang)
//Lokasi Asli: Baris 47-57 (di dalam initPage).

//Kode Perbaikan:

// Baris 47-57 (Refaktor menggunakan Early Return)
if (!destinationId) return;

if (pathName.includes(CONFIG.PAGES.REVIEW)) {
    return handleReviewPageLoad(destinationId);
} 
if (pathName.includes(CONFIG.PAGES.BOOKING)) {
    return handleBookingPageLoad(destinationId);
}
handleDetailPageLoad(destinationId);



//3. Pelanggaran: SRP (Pemisahan Fetch & Render)
//Lokasi Asli: Baris 75-81 (Fungsi loadBestDestinations).

//Kode Perbaikan:
// Baris 75-81 (Dipecah menjadi 2 fungsi)
async function loadBestDestinations() {
    const products = await fetchDestinationsFromAPI();
    renderBestDestinationsUI(products.slice(0, 5));
}

function renderBestDestinationsUI(items) {
    const container = document.getElementById('best-destinations-list');
    container.innerHTML = items.length ? '' : '<p>Belum ada data.</p>';
    // ... pindahkan loop forEach ke sini
}




//4. Pelanggaran: DRY (Logika Stok Tiket)
//Lokasi Asli: Baris 85-100.

//Kode Perbaikan:
// Buat fungsi helper baru (bisa diletakkan di luar)
function getStockComponent(stock, detailUrl) {
    if (stock <= 0) return {
        btn: `<a href="#" class="visit-btn" style="background:#555; pointer-events:none;">SOLD OUT</a>`,
        badge: `<div class="badge-status">HABIS</div>`
    };
    return {
        btn: `<a href="${detailUrl}" class="visit-btn">VISIT →</a>`,
        badge: `<div class="badge-status">Sisa: ${stock}</div>`
    };
}



//5. Pelanggaran: Redundant Comments
//Lokasi Asli: Baris 14, 34, 46, 73.

//Kode Perbaikan:
//Cukup hapus komentar yang menjelaskan nama fungsi, misalnya hapus:
// JALANKAN FUNGSI UTAMA (Baris 34)
// HALAMAN HOME (INDEX) (Baris 73)