import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowDown, ArrowRight } from 'lucide-react';
import { getContactSettings, buildWALink } from '../hooks/useContactSettings';

/*
 * PartnershipPage.jsx
 * --------------------
 * Warna project (tailwind.config.js):
 *   charcoal DEFAULT = #1a1a1a  |  charcoal.dark = #121212
 *   nude DEFAULT     = #c49a6c  |  nude.hover    = #b08556
 *   offwhite         = #fbfbfb
 *
 * AOS global di app.jsx (ScrollToTop). Dipakai hanya untuk:
 *   - Hero (chip sudah dihapus, hanya headline/sub/cta via Framer Motion)
 *   - Skema Sederhana (fade-up per langkah)
 *   - Section Closing (fade-up bertahap)
 * Section Model 01 & 02 STATIC — tidak ada data-aos sama sekali
 * agar scroll mulus tanpa patah.
 *
 * Tombol AJUKAN KERJASAMA: gaya "pill putih" seperti PARTNER WITH US
 * di halaman Distribution (bg-white text-charcoal rounded-full).
 */

// ─── Framer Motion helper (hero saja) ────────────────────────────────────────
const heroStagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};
const heroFadeUp = {
    hidden: { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

// ─── CTA WhatsApp ─────────────────────────────────────────────────────────────
const WA_MSG =
    'Halo Shofi Eyelash, saya tertarik dengan peluang kerjasama Partnership. Boleh minta info lebih lanjut?';

// ─── Reusable pill-white button (sama dengan PARTNER WITH US di Distribution) ─
function AjukanBtn({ ctaUrl, large = false }) {
    return (
        <a
            href={ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`
                inline-block mt-8 font-semibold tracking-[0.2em] uppercase rounded-full
                bg-white text-charcoal hover:bg-neutral-200
                transition-all duration-300 shadow-md hover:scale-105
                ${large
                    ? 'px-10 sm:px-12 py-4 sm:py-5 text-xs sm:text-sm w-full sm:w-auto text-center'
                    : 'px-8 py-3 text-xs w-full sm:w-auto text-center'}
            `}
        >
            {large ? 'AJUKAN KERJASAMA & KONSULTASI GRATIS' : 'AJUKAN KERJASAMA'}
        </a>
    );
}

// ─── Checklist item (poin centang) — STATIC, tanpa data-aos ──────────────────
function CheckItem({ bold, rest }) {
    return (
        <li className="flex items-start gap-3 text-sm">
            <span className="mt-0.5 w-4 h-4 flex items-center justify-center shrink-0">
                <Check size={12} className="text-nude" />
            </span>
            <span className="text-neutral-400">
                <span className="text-white font-semibold">{bold}</span>
                {rest}
            </span>
        </li>
    );
}

export default function PartnershipPage() {
    const contacts = getContactSettings();
    const ctaUrl = buildWALink(contacts.waDistributor, WA_MSG);

    const scrollToCTA = () => {
        const el = document.getElementById('partnership-cta');
        if (el) {
            const offset = el.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({ top: offset, behavior: 'smooth' });
        }
    };

    return (
        <div className="w-full font-sans bg-charcoal-dark text-white">

            {/* ══════════════════════════════════════════════════════════════════
                1. HERO — full-width foto latar, overlay gelap
                   Chip PT GSU dihapus sesuai permintaan revisi 2.
                   Animasi via Framer Motion (bukan AOS) agar tidak flash
                   saat halaman pertama dimuat.
            ══════════════════════════════════════════════════════════════════ */}
            <section className="relative w-full min-h-[85vh] lg:min-h-screen flex flex-col items-center justify-center text-center overflow-clip">
                {/* Background photo — tidak dianimasikan */}
                <div className="absolute inset-0 w-full h-full z-0">
                    {/*
                     * Photo by Hanna Postova from Unsplash: photo-1570172619644
                     * Lisensi: Unsplash Free
                     * TODO: ganti dengan foto asli studio Shofi Eyelash bila tersedia dari client
                     */}
                    <img
                        src="/assets/images/partnership/hero-studio.jpg"
                        alt="Interior studio eyelash Shofi Eyelash yang hangat dan elegan"
                        className="w-full h-full object-cover object-center"
                        loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/58 to-black/72" />
                </div>

                {/* Hero content — Framer Motion stagger, tanpa chip eyebrow */}
                <motion.div
                    className="relative z-10 max-w-3xl mx-auto px-4"
                    variants={heroStagger}
                    initial="hidden"
                    animate="show"
                >
                    {/* Headline — kalimat 1 putih, kalimat 2 emas */}
                    <motion.h1
                        variants={heroFadeUp}
                        className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight tracking-wide text-white mb-6"
                    >
                        Punya Ruko atau Dana Nganggur?<br />
                        <span className="text-nude">Biar Shofi yang Kerja, Kamu yang Panen.</span>
                    </motion.h1>

                    {/* Sub-headline — tanpa em dash */}
                    <motion.p
                        variants={heroFadeUp}
                        className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-10"
                    >
                        Peluang kemitraan eksklusif ekspansi Shofi Eyelash. Tanpa perlu paham bisnis
                        kecantikan atau urus operasional. Cukup jadi partner, kami kelola semuanya.
                    </motion.p>

                    {/* CTA scroll — tetap sebagai link teks */}
                    <motion.button
                        variants={heroFadeUp}
                        onClick={scrollToCTA}
                        className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors"
                    >
                        <span>LIHAT PELUANG KERJASAMA</span>
                        <ArrowDown size={14} className="animate-bounce" />
                    </motion.button>
                </motion.div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                2. SPLIT CHECKERBOARD — Model 01 & 02
                   TIDAK ADA data-aos di sini sama sekali.
                   overflow-x: clip (bukan hidden) agar tidak buat
                   scroll container baru yang bisa memengaruhi scroll perf.
            ══════════════════════════════════════════════════════════════════ */}
            <section id="partnership-models" aria-label="Model Kerjasama">

                {/* ── BARIS 1: Teks Ruko (kiri) | Foto Ruko (kanan) ─────────── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 overflow-x-clip">

                    {/* Foto Ruko — mobile: order-1 (tampil dulu), desktop: order-2 (kanan) */}
                    <div className="order-1 lg:order-2 relative min-h-[280px] lg:min-h-[520px]">
                        {/*
                         * Photo by Pexels (pexels-photo-1884581) — Asian boutique storefront
                         * Lisensi: Pexels Free
                         * TODO: ganti dengan foto ruko / fasad studio Shofi Eyelash dari client
                         */}
                        <img
                            src="/assets/images/partnership/ruko-storefront.jpg"
                            alt="Fasad ruko modern bergaya Asia Tenggara yang akan menjadi studio Shofi Eyelash"
                            className="absolute inset-0 w-full h-full object-cover object-center"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/15" />
                    </div>

                    {/* Teks Model 01 — mobile: order-2, desktop: order-1 (kiri) — STATIC */}
                    <div className="order-2 lg:order-1 bg-charcoal flex flex-col justify-center px-10 sm:px-14 lg:px-16 py-16 lg:py-20 min-h-[520px]">

                        {/* Eyebrow — titik tengah, tanpa em dash */}
                        <span className="text-[9px] font-semibold tracking-[0.3em] uppercase text-nude border border-nude/30 px-3 py-1 w-fit mb-6">
                            MODEL 01 · UNTUK PEMILIK RUKO
                        </span>

                        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-tight mb-6">
                            Ruko Kosong Jadi<br />Mesin Uang Bulanan.
                        </h2>

                        {/* Deskripsi — tanpa em dash */}
                        <p className="text-neutral-400 text-sm leading-relaxed mb-8">
                            Jangan biarkan ruko Anda terus menguras biaya perawatan tanpa pemasukan.
                            Kami sulap properti Anda menjadi studio eyelash premium dengan sistem{' '}
                            <span className="text-white font-semibold">Bagi Hasil Omzet</span>, jauh
                            lebih menguntungkan daripada sewa biasa.
                        </p>

                        {/* Yang Anda Dapat */}
                        <div className="mb-8">
                            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-nude/70 mb-4">
                                YANG ANDA DAPAT
                            </p>
                            <ul className="space-y-3">
                                <CheckItem
                                    bold="Bagi Hasil Omzet:"
                                    rest=" Potensi profit ikut naik saat studio ramai, bukan sekadar harga sewa mati."
                                />
                                <CheckItem
                                    bold="Nol Modal & Terima Beres:"
                                    rest=" Renovasi, peralatan, karyawan, hingga promosi 100% kami yang urus."
                                />
                                <CheckItem
                                    bold="Aset Terawat:"
                                    rest=" Properti Anda terjaga kebersihannya dan nilai investasinya ikut naik."
                                />
                                <CheckItem
                                    bold="Laporan Transparan:"
                                    rest=" Pantau omzet langsung dari sistem kasir kapan saja."
                                />
                            </ul>
                        </div>

                        {/* Callout — SYARAT RUKO */}
                        <div className="border-l-2 border-nude pl-4 py-2 mb-2">
                            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-nude mb-1">
                                SYARAT RUKO
                            </p>
                            <p className="text-sm text-neutral-300 leading-relaxed">
                                Lokasi strategis di pinggir jalan utama dengan luas minimal 100 m².
                            </p>
                        </div>

                        <AjukanBtn ctaUrl={ctaUrl} />
                    </div>
                </div>

                {/* ── BARIS 2: Foto Dana (kiri) | Teks Dana (kanan) ─────────── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 overflow-x-clip">

                    {/* Foto investor planning — mobile: order-1, desktop: order-1 (kiri) */}
                    <div className="order-1 relative min-h-[280px] lg:min-h-[520px]">
                        {/*
                         * Photo by Pexels (pexels-photo-3184465) — Asian business meeting
                         * Lisensi: Pexels Free
                         * TODO: ganti dengan foto diskusi investasi / perencanaan dari client
                         */}
                        <img
                            src="/assets/images/partnership/investor-planning.jpg"
                            alt="Diskusi perencanaan investasi bisnis kecantikan Shofi Eyelash"
                            className="absolute inset-0 w-full h-full object-cover object-center"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/15" />
                    </div>

                    {/* Teks Model 02 — mobile: order-2, desktop: order-2 (kanan) — STATIC */}
                    <div className="order-2 bg-charcoal-dark flex flex-col justify-center px-10 sm:px-14 lg:px-16 py-16 lg:py-20 min-h-[520px]">

                        {/* Eyebrow — titik tengah, tanpa em dash */}
                        <span className="text-[9px] font-semibold tracking-[0.3em] uppercase text-nude border border-nude/30 px-3 py-1 w-fit mb-6">
                            MODEL 02 · UNTUK PEMILIK DANA
                        </span>

                        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-tight mb-6">
                            Punya Dana? Ikut Punya Bisnis<br />Kecantikan Tanpa Harus<br />Jadi Bos Salon.
                        </h2>

                        {/* Deskripsi */}
                        <p className="text-neutral-400 text-sm leading-relaxed mb-8">
                            Nikmati potensi profit besar industri kecantikan tanpa pusing urus terapis,
                            stok produk, maupun promosi harian. Anda cukup tanamkan modal, biarkan tim kami
                            mengeksekusi operasional 100% hingga menghasilkan bagi hasil.
                        </p>

                        {/* Kenapa Shofi Beda */}
                        <div className="mb-8">
                            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-nude/70 mb-4">
                                KENAPA SHOFI BEDA DARI INVESTASI LAIN?
                            </p>
                            <ul className="space-y-3">
                                <CheckItem
                                    bold="Sistem Sudah Terbukti:"
                                    rest=" Bukan mulai dari nol; cabang baru tinggal menduplikasi brand, SOP, dan basis pelanggan setia Shofi di Wonogiri."
                                />
                                {/* tanpa en dash, diganti "hingga" */}
                                <CheckItem
                                    bold="Perputaran Uang Cepat:"
                                    rest=" Layanan eyelash memiliki tingkat repeat order tinggi setiap 2 hingga 3 minggu sekali, bukan bisnis musiman."
                                />
                                {/* tanpa em dash, diganti koma + "yaitu" */}
                                <CheckItem
                                    bold="Alokasi Aset Jelas:"
                                    rest=" Dana Anda dialokasikan langsung pada aset fisik, yaitu renovasi studio, peralatan premium, dan stok produk."
                                />
                                <CheckItem
                                    bold="Risiko Terukur & Transparan:"
                                    rest=" Dapatkan proyeksi omzet, perhitungan titik impas (BEP), dan skema bagi hasil yang jelas sebelum berinvestasi."
                                />
                            </ul>
                        </div>

                        <AjukanBtn ctaUrl={ctaUrl} />
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                3. SKEMA SEDERHANA — band penuh lebar
                   AOS fade-up ringan per langkah (elemen kecil, aman).
            ══════════════════════════════════════════════════════════════════ */}
            <section className="bg-black py-16 md:py-20 px-4">
                <div className="max-w-5xl mx-auto">
                    <p
                        className="text-center text-[10px] font-semibold tracking-[0.35em] uppercase text-nude mb-12"
                        data-aos="fade-up"
                        data-aos-duration="500"
                    >
                        SKEMA SEDERHANA
                    </p>

                    <div className="flex flex-col lg:flex-row items-center justify-center">
                        {[
                            { num: '01', label: 'Anda\nBerinvestasi' },
                            { num: '02', label: 'Kami Bangun\n& Kelola Cabang' },
                            { num: '03', label: 'Omzet\nMasuk' },
                            { num: '04', label: 'Bagi Hasil\nBulanan' },
                        ].map((step, i, arr) => (
                            <React.Fragment key={i}>
                                <div
                                    className="flex flex-col items-center text-center px-6 py-4 min-w-[140px]"
                                    data-aos="fade-up"
                                    data-aos-delay={i * 100}
                                    data-aos-duration="500"
                                >
                                    <span className="font-serif text-3xl text-nude/30 font-normal leading-none mb-2">
                                        {step.num}
                                    </span>
                                    <span className="text-sm font-semibold text-white leading-snug whitespace-pre-line">
                                        {step.label}
                                    </span>
                                </div>

                                {i < arr.length - 1 && (
                                    <div
                                        className="flex items-center justify-center"
                                        data-aos="fade-up"
                                        data-aos-delay={i * 100 + 50}
                                        data-aos-duration="400"
                                    >
                                        <ArrowRight
                                            size={20}
                                            className="text-nude/40 rotate-90 lg:rotate-0 my-1 lg:my-0 mx-0 lg:mx-2"
                                        />
                                    </div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                4. SECTION PENUTUP + CTA
                   AOS fade-up ringan. Overlay gelap agar micro-copy kontras.
                   Tombol utama: gaya pill putih + padding lebih lega.
            ══════════════════════════════════════════════════════════════════ */}
            <section
                id="partnership-cta"
                className="relative py-20 md:py-32 px-4 text-center overflow-clip"
            >
                {/* Background photo */}
                <div className="absolute inset-0 w-full h-full z-0">
                    {/*
                     * Photo by Bia Limova from Pexels: pexels-photo-33175648
                     * Lisensi: Pexels Free
                     * Sama dengan gambar card Partnership di Home — selaras dengan pesan
                     * "satu kota, satu partner".
                     * TODO: ganti dengan foto asli dari client bila tersedia
                     */}
                    <img
                        src="/assets/images/partnership/partnership-handshake.jpg"
                        alt="Jabat tangan kemitraan bisnis Shofi Eyelash"
                        className="w-full h-full object-cover object-center"
                        loading="lazy"
                    />
                    {/* Overlay gelap pekat agar teks dan micro-copy kontras >= 4.5:1 */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/72 via-black/75 to-black/82" />
                </div>

                <div className="relative z-10 max-w-2xl mx-auto">
                    {/* Eyebrow */}
                    <span
                        className="inline-block text-[10px] font-semibold tracking-[0.3em] text-nude uppercase mb-6 border border-nude/30 px-4 py-1.5"
                        data-aos="fade-up"
                        data-aos-duration="500"
                    >
                        SLOT TERBATAS
                    </span>

                    {/* Headline */}
                    <h2
                        className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight mb-8"
                        data-aos="fade-up"
                        data-aos-delay="100"
                        data-aos-duration="550"
                    >
                        Kami Hanya Buka 1 Cabang<br />di Tiap Kota.
                    </h2>

                    {/* Deskripsi */}
                    <p
                        className="text-neutral-300 text-sm leading-relaxed mb-10 text-center"
                        data-aos="fade-up"
                        data-aos-delay="180"
                        data-aos-duration="550"
                    >
                        Satu kota, satu partner. Kami mencari mitra dengan lokasi strategis dan visi
                        yang sejalan untuk membangun brand kecantikan yang elegan dan terpercaya.
                        Jangan sampai slot kota Anda diambil lebih dulu oleh orang lain.
                    </p>

                    {/* CTA Button + micro-copy */}
                    <div
                        data-aos="fade-up"
                        data-aos-delay="260"
                        data-aos-duration="500"
                    >
                        {/* Tombol utama: pill putih, padding lebih lega */}
                        <AjukanBtn ctaUrl={ctaUrl} large />

                        {/*
                         * Micro-copy: putih opacity 88%, 15px, text-shadow halus
                         * Kontras >= 4.5:1 di atas overlay black/72+
                         */}
                        <p
                            className="mt-5 text-[15px] leading-[1.6] max-w-[520px] mx-auto text-white/[.88]"
                            style={{ textShadow: '0 1px 12px rgba(0,0,0,.6)' }}
                        >
                            Tanpa komitmen di awal. Mari diskusi dan hitung proyeksinya bersama.
                            Jika cocok kita jalan, jika belum tetap menjadi teman.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
