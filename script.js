document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Logika Dark/Light Mode ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    let isDarkMode = false;
    
    function loadTheme() {
        try {
            const storedTheme = localStorage.getItem('theme');
            if (storedTheme === 'dark') {
                isDarkMode = true;
                document.body.classList.add('dark-mode');
            } else {
                isDarkMode = false;
                document.body.classList.remove('dark-mode');
            }
        } catch (error) {
            console.error("Gagal memuat tema:", error);
        }
    }
    
    function toggleTheme() {
        isDarkMode = !isDarkMode;
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            try { localStorage.setItem('theme', 'dark'); } catch (e) { console.error(e); }
        } else {
            document.body.classList.remove('dark-mode');
            try { localStorage.setItem('theme', 'light'); } catch (e) { console.error(e); }
        }
    }
    
    themeToggleBtn.addEventListener('click', toggleTheme);
    loadTheme();

    // --- 2. Logika Markdown Viewer ---

    // Ambil Elemen DOM
    const markdownInput = document.getElementById('markdown-input');
    const htmlOutput = document.getElementById('html-output');

    // Contoh teks awal
    const defaultMarkdown = `
# Halo!
## Ini adalah Penampil Markdown
Ketik **Markdown** di panel sebelah kiri.

- Daftar item 1
- Daftar item 2

> Sebuah blockquote inspiratif.

\`\`\`javascript
// Ini adalah blok kode
function sapa() {
    console.log("Halo, Dunia!");
}
\`\`\`

![Gambar Acak](https://source.unsplash.com/random/300x200)
    `;

    // Fungsi untuk mengonversi dan me-render
    function convertMarkdown() {
        const markdownText = markdownInput.value;
        
        // Gunakan fungsi 'marked.parse()' dari library
        // Ini akan otomatis mengonversi & membersihkan (sanitize) HTML
        const htmlText = marked.parse(markdownText);
        
        htmlOutput.innerHTML = htmlText;
    }

    // --- 3. Event Listeners & Inisialisasi ---

    // Panggil fungsi saat ada input di textarea
    markdownInput.addEventListener('input', convertMarkdown);

    // Inisialisasi
    markdownInput.value = defaultMarkdown; // Isi dengan teks default
    convertMarkdown(); // Render teks default saat halaman dimuat

});