# SMKN 2 Kota Bekasi - Website Sekolah

Website sekolah menengah kejuruan dengan HTML, CSS, dan JavaScript menggunakan Tailwind CSS.

## 📁 Struktur Folder

```
KhadaviLSP/
├── index.html                 # Halaman utama website sekolah
├── layouts/
│   ├── header.html           # Komponen header dengan navigasi
│   └── footer.html           # Komponen footer
├── pages/                     # Folder untuk halaman tambahan
├── css/
│   └── style.css             # Custom CSS dan Bootstrap
├── js/
│   ├── main.js               # JavaScript utama (mengelola header/footer)
│   └── bootstrap.bundle.min.js
├── image/                    # Folder untuk gambar
├── package.json              # Konfigurasi project
├── vite.config.js            # Konfigurasi Vite
├── tailwind.config.js        # Konfigurasi Tailwind CSS
└── postcss.config.js         # Konfigurasi PostCSS
```

## 🚀 Fitur Utama

### Header (layouts/header.html)
- Navigasi responsif dengan logo sekolah
- Mobile menu toggle
- Link navigasi ke semua section

### Footer (layouts/footer.html)
- Informasi sekolah
- Links ke program keahlian
- Kontak dan alamat sekolah
- Social media links

### Halaman Utama (index.html)

#### 1. Hero Section
- Banner utama dengan call-to-action
- Nama sekolah SMKN 2 Kota Bekasi
- Gradient background yang menarik

#### 2. About Section (Tentang Sekolah Kami)
- Profil sekolah
- Visi dan Misi sekolah
- Komitmen terhadap kualitas pendidikan

#### 3. Programs Section (Program Keahlian)
- Teknik Informatika
- Teknik Mesin
- Teknik Bangunan
- Card design yang responsif

#### 4. Facilities Section (Fasilitas & Prestasi)
- Fasilitas: Laboratorium Komputer, Workshop Mesin, Perpustakaan Digital
- Prestasi: Juara Kompetisi, Sertifikasi, Alumni Sukses

#### 5. Contact Section (Hubungi Kami)
- Formulir pendaftaran peserta didik baru
- Informasi kontak sekolah
- Alamat dan jam operasional
- Nomor telepon dan email

## 🎨 Teknologi Yang Digunakan

- **HTML5** - Struktur semantik
- **Tailwind CSS** - Framework CSS utility-first
- **Bootstrap** - UI components (opsional)
- **Vanilla JavaScript** - Interaktivitas
- **Vite** - Build tool

## 📱 Responsive Design

Website ini fully responsive dan dioptimalkan untuk:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

Mobile menu toggle secara otomatis muncul di ukuran layar kecil.

## ⚡ Fitur JavaScript

1. **Dynamic Header & Footer Loading** - Header dan footer dimuat dinamis dari file layout
2. **Mobile Menu Toggle** - Menu navigasi responsif untuk mobile
3. **Smooth Scrolling** - Navigasi dengan smooth scroll
4. **Contact Form Handler** - Validasi dan handling form pendaftaran
5. **Event Listeners** - Link clicks dan form submissions

## 🛠️ Cara Menggunakan

### Development Mode
```bash
npm install
npm run dev
```

### Build Production
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

## 📝 Customization

### Mengubah Warna
Edit file `tailwind.config.js` atau `css/style.css` untuk mengubah warna brand sekolah.

### Menambah Section Baru
1. Tambahkan section baru di `index.html`
2. Style dengan Tailwind CSS classes
3. Tambahkan JavaScript jika diperlukan di `js/main.js`

### Menambah Halaman Baru
1. Buat file HTML baru di folder `pages/`
2. Copy struktur dari `index.html`
3. Ganti konten sesuai kebutuhan
4. Header dan Footer akan otomatis dimuat via JavaScript

## 🔗 Links & Navigasi

- Semua link navigasi menggunakan anchor tags (#)
- Smooth scrolling otomatis ke section yang dituju
- Mobile menu otomatis tertutup setelah klik link

## 📞 Kontak Sekolah

Email: info@smkn2bekasi.sch.id
Telepon: +62 21-8841-2345
Alamat: Jl. Ahmad Yani No. 1, Bekasi Timur, Kota Bekasi, Jawa Barat 17112
Jam Operasional: Senin - Jumat: 07:00 - 16:00

---

**SMKN 2 Kota Bekasi © 2026**
