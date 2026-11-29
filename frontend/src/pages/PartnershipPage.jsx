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
 * AOS sudah diinisialisasi global di app.jsx (ScrollToTop).
 * Di sini cukup pakai atribut data-aos, data-aos-delay, data-aos-duration.
 * Animasi: fade-up | fade-right | fade-left | fade — sesuai panduan.
 * overflow-x: hidden pada section lateral agar fade-right/left tidak scroll horizontal.
 */

// ─── Framer Motion helper (hero saja, sisanya AOS) ───────────────────────────
const heroStagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};
const heroFadeUp = {
    hidden: { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

// ─── CTA WhatsApp ─────────────────────────────────────────────────────────────
const WA_MSG =
    'Halo Shofi Eyelash, saya tertarik dengan peluang kerjasama Partnership. Boleh minta info lebih lanjut?';

// ─── Reusable outline-tan button ─────────────────────────────────────────────
function AjukanBtn({ ctaUrl }) {
    return (
        <a
            href={ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 text-[10px] font-semibold tracking-[0.25em] uppercase px-6 py-3
                       border border-nude text-nude hover:bg-nude hover:text-charcoal
                       transition-all duration-300 w-full sm:w-auto text-center"
        >
            AJUKAN KERJASAMA
        </a>
    );
}

// ─── Checklist item (poin centang) ───────────────────────────────────────────
function CheckItem({ bold, rest, delay = 0 }) {
    return (
        <li
            className="flex items-start gap-3 text-sm"
            data-aos="fade-up"
            data-aos-delay={delay}
            data-aos-duration="600"
        >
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
                   Foto hero dianimasikan Framer Motion (bukan AOS) agar
                   tidak ada flash/delay saat halaman pertama dimuat.
            ══════════════════════════════════════════════════════════════════ */}
            <section className="relative w-full min-h-[85vh] lg:min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
                {/* Background photo — tidak dianimasikan */}
                <div className="absolute inset-0 w-full h-full z-0">
                    {/*
                     * Sumber: Unsplash — photo-1570172619644 (beauty salon interior, warm tones)
                     * Fotografer: Hanna Postova | Lisensi: Unsplash Free
                     * TODO: ganti dengan foto asli studio Shofi Eyelash bila sudah tersedia dari client
                     */}
                    <img
                        src="/assets/images/partnership/hero-studio.jpg"
                        alt="Interior studio eyelash Shofi Eyelash yang hangat dan elegan"
                        className="w-full h-full object-cover object-center"
                        loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/58 to-black/72" />
                </div>

                {/* Hero content — Framer Motion stagger */}
                <motion.div
                    className="relative z-10 max-w-3xl mx-auto px-4"
                    variants={heroStagger}
                    initial="hidden"
                    animate="show"
                >
                    {/* Chip */}
                    <motion.span
                        variants={heroFadeUp}
                        className="inline-block text-[10px] font-semibold tracking-[0.3em] text-nude uppercase mb-8 border border-nude/40 px-4 py-1.5"
                    >
                        PT GSU — SHOFI EYELASH
                    </motion.span>

                    {/* Headline — kalimat 1 putih, kalimat 2 emas */}
                    <motion.h1
                        variants={heroFadeUp}
                        className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight tracking-wide text-white mb-6"
                    >
                        Punya Ruko atau Dana Nganggur?<br />
                        <span className="text-nude">Biar Shofi yang Kerja, Kamu yang Panen.</span>
                    </motion.h1>

                    {/* Sub-headline */}
                    <motion.p
                        variants={heroFadeUp}
                        className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-10"
                    >
                        Peluang kemitraan eksklusif ekspansi Shofi Eyelash. Tanpa perlu paham bisnis
                        kecantikan atau urus operasional—cukup jadi partner, kami kelola semuanya.
                    </motion.p>

                    {/* CTA scroll */}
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
                   overflow-x:hidden per-row mencegah scroll horizontal dari
                   fade-right / fade-left di layar sempit.
            ══════════════════════════════════════════════════════════════════ */}
            <section id="partnership-models" aria-label="Model Kerjasama">

                {/* ── BARIS 1: Teks Ruko (kiri) | Foto Ruko (kanan) ─────────── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 overflow-x-hidden">

                    {/* Foto Ruko — mobile: order-1 (tampil dulu), desktop: order-2 (kanan) */}
                    <div
                        className="order-1 lg:order-2 relative min-h-[280px] lg:min-h-[520px]"
                        data-aos="fade"
                        data-aos-duration="800"
                    >
                        {/*
                         * Sumber: Unsplash — photo-1555529902 (Asian boutique shopfront)
                         * Lisensi: Unsplash Free
                         * TODO: ganti dengan foto ruko / fasad studio Shofi Eyelash dari client
                         */}
                        <img
                            src="/assets/images/partnership/ruko-storefront.jpg"
                            alt="Fasad ruko modern di Asia Tenggara yang akan menjadi studio Shofi Eyelash"
                            className="absolute inset-0 w-full h-full object-cover object-center"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/20" />
                    </div>

                    {/* Teks Model 01 — mobile: order-2, desktop: order-1 (kiri) */}
                    <div
                        className="order-2 lg:order-1 bg-charcoal flex flex-col justify-center
                                   px-10 sm:px-14 lg:px-16 py-16 lg:py-20 min-h-[520px]"
                        data-aos="fade-right"
                        data-aos-duration="700"
                        data-aos-offset="80"
                    >
                        {/* Eyebrow */}
                        <span className="text-[9px] font-semibold tracking-[0.3em] uppercase text-nude border border-nude/30 px-3 py-1 w-fit mb-6">
                            MODEL 01 — UNTUK PEMILIK RUKO
                        </span>

                        {/* Headline */}
                        <h2
                            className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-tight mb-6"
                            data-aos="fade-up"
                            data-aos-delay="80"
                            data-aos-duration="600"
                        >
                            Ruko Kosong Jadi<br />Mesin Uang Bulanan.
                        </h2>

                        {/* Deskripsi */}
                        <p
                            className="text-neutral-400 text-sm leading-relaxed mb-8"
                            data-aos="fade-up"
                            data-aos-delay="140"
                            data-aos-duration="600"
                        >
                            Jangan biarkan ruko Anda terus menguras biaya perawatan tanpa pemasukan.
                            Kami sulap properti Anda menjadi studio eyelash premium dengan sistem{' '}
                            <span className="text-white font-semibold">Bagi Hasil Omzet</span>—jauh
                            lebih menguntungkan daripada sewa biasa.
                        </p>

                        {/* Yang Anda Dapat */}
                        <div className="mb-8">
                            <p
                                className="text-[10px] font-semibold tracking-[0.2em] uppercase text-nude/70 mb-4"
                                data-aos="fade-up"
                                data-aos-delay="160"
                                data-aos-duration="500"
                            >
                                YANG ANDA DAPAT
                            </p>
                            <ul className="space-y-3">
                                <CheckItem
                                    bold="Bagi Hasil Omzet:"
                                    rest=" Potensi profit ikut naik saat studio ramai, bukan sekadar harga sewa mati."
                                    delay={200}
                                />
                                <CheckItem
                                    bold="Nol Modal & Terima Beres:"
                                    rest=" Renovasi, peralatan, karyawan, hingga promosi 100% kami yang urus."
                                    delay={280}
                                />
                                <CheckItem
                                    bold="Aset Terawat:"
                                    rest=" Properti Anda terjaga kebersihannya dan nilai investasinya ikut naik."
                                    delay={360}
                                />
                                <CheckItem
                                    bold="Laporan Transparan:"
                                    rest=" Pantau omzet langsung dari sistem kasir kapan saja."
                                    delay={440}
                                />
                            </ul>
                        </div>

                        {/* Callout — SYARAT RUKO */}
                        <div
                            className="border-l-2 border-nude pl-4 py-2 mb-2"
                            data-aos="fade-up"
                            data-aos-delay="300"
                            data-aos-duration="600"
                        >
                            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-nude mb-1">
                                SYARAT RUKO
                            </p>
                            <p className="text-sm text-neutral-300 leading-relaxed">
                                Lokasi strategis di pinggir jalan utama dengan luas minimal 100 m².
                            </p>
                        </div>

                        <div data-aos="fade-up" data-aos-delay="360" data-aos-duration="600">
                            <AjukanBtn ctaUrl={ctaUrl} />
                        </div>
                    </div>
                </div>

                {/* ── BARIS 2: Foto treatment (kiri) | Teks Dana (kanan) ─────── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 overflow-x-hidden">

                    {/* Foto treatment — mobile: order-1, desktop: order-1 (kiri) */}
                    <div
                        className="order-1 relative min-h-[280px] lg:min-h-[520px]"
                        data-aos="fade"
                        data-aos-duration="800"
                    >
                        {/*
                         * Sumber: Unsplash — photo-1633681926022 (eyelash extension treatment)
                         * Lisensi: Unsplash Free
                         * TODO: ganti dengan foto proses treatment asli Shofi Eyelash dari client
                         */}
                        <img
                            src="/assets/images/partnership/eyelash-treatment.jpg"
                            alt="Proses perawatan eyelash extension di studio Shofi Eyelash"
                            className="absolute inset-0 w-full h-full object-cover object-top"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/20" />
                    </div>

                    {/* Teks Model 02 — mobile: order-2, desktop: order-2 (kanan) */}
                    <div
                        className="order-2 bg-charcoal-dark flex flex-col justify-center
                                   px-10 sm:px-14 lg:px-16 py-16 lg:py-20 min-h-[520px]"
                        data-aos="fade-left"
                        data-aos-duration="700"
                        data-aos-offset="80"
                    >
                        {/* Eyebrow */}
                        <span className="text-[9px] font-semibold tracking-[0.3em] uppercase text-nude border border-nude/30 px-3 py-1 w-fit mb-6">
                            MODEL 02 — UNTUK PEMILIK DANA
                        </span>

                        {/* Headline */}
                        <h2
                            className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-tight mb-6"
                            data-aos="fade-up"
                            data-aos-delay="80"
                            data-aos-duration="600"
                        >
                            Punya Dana? Ikut Punya Bisnis<br />Kecantikan Tanpa Harus<br />Jadi Bos Salon.
                        </h2>

                        {/* Deskripsi */}
                        <p
                            className="text-neutral-400 text-sm leading-relaxed mb-8"
                            data-aos="fade-up"
                            data-aos-delay="140"
                            data-aos-duration="600"
                        >
                            Nikmati potensi profit besar industri kecantikan tanpa pusing urus terapis,
                            stok produk, maupun promosi harian. Anda cukup tanamkan modal, biarkan tim kami
                            mengeksekusi operasional 100% hingga menghasilkan bagi hasil.
                        </p>

                        {/* Kenapa Shofi Beda */}
                        <div className="mb-8">
                            <p
                                className="text-[10px] font-semibold tracking-[0.2em] uppercase text-nude/70 mb-4"
                                data-aos="fade-up"
                                data-aos-delay="160"
                                data-aos-duration="500"
                            >
                                KENAPA SHOFI BEDA DARI INVESTASI LAIN?
                            </p>
                            <ul className="space-y-3">
                                <CheckItem
                                    bold="Sistem Sudah Terbukti:"
                                    rest=" Bukan mulai dari nol; cabang baru tinggal menduplikasi brand, SOP, dan basis pelanggan setia Shofi di Wonogiri."
                                    delay={200}
                                />
                                <CheckItem
                                    bold="Perputaran Uang Cepat:"
                                    rest=" Layanan eyelash memiliki tingkat repeat order tinggi setiap 2–3 minggu sekali, bukan bisnis musiman."
                                    delay={280}
                                />
                                <CheckItem
                                    bold="Alokasi Aset Jelas:"
                                    rest=" Dana Anda dialokasikan langsung pada aset fisik—renovasi studio, peralatan premium, dan stok produk."
                                    delay={360}
                                />
                                <CheckItem
                                    bold="Risiko Terukur & Transparan:"
                                    rest=" Dapatkan proyeksi omzet, perhitungan titik impas (BEP), dan skema bagi hasil yang jelas sebelum berinvestasi."
                                    delay={440}
                                />
                            </ul>
                        </div>

                        <div data-aos="fade-up" data-aos-delay="360" data-aos-duration="600">
                            <AjukanBtn ctaUrl={ctaUrl} />
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                3. SKEMA SEDERHANA — band penuh lebar
            ══════════════════════════════════════════════════════════════════ */}
            <section className="bg-black py-16 md:py-20 px-4">
                <div className="max-w-5xl mx-auto">
                    <p
                        className="text-center text-[10px] font-semibold tracking-[0.35em] uppercase text-nude mb-12"
                        data-aos="fade-up"
                        data-aos-duration="600"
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
                                    data-aos-duration="600"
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
                   Overlay minimal rgba(0,0,0,.72) agar micro-copy kontras ≥4.5:1
            ══════════════════════════════════════════════════════════════════ */}
            <section
                id="partnership-cta"
                className="relative py-20 md:py-32 px-4 text-center overflow-hidden"
            >
                {/* Background photo */}
                <div className="absolute inset-0 w-full h-full z-0">
                    {/*
                     * Sumber: Unsplash — photo-1516975080664 (beauty salon interior warm)
                     * Lisensi: Unsplash Free
                     * TODO: ganti dengan foto detail alat / suasana studio Shofi Eyelash dari client
                     */}
                    <img
                        src="/assets/images/partnership/closing-bg.jpg"
                        alt="Suasana interior studio kecantikan eyelash yang hangat dan elegan"
                        className="w-full h-full object-cover object-center"
                        loading="lazy"
                    />
                    {/* Overlay pekat agar teks & micro-copy terbaca jelas (≥4.5:1) */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/72 to-black/80" />
                </div>

                <div className="relative z-10 max-w-2xl mx-auto">
                    {/* Eyebrow */}
                    <span
                        className="inline-block text-[10px] font-semibold tracking-[0.3em] text-nude uppercase mb-6 border border-nude/30 px-4 py-1.5"
                        data-aos="fade-up"
                        data-aos-duration="600"
                    >
                        SLOT TERBATAS
                    </span>

                    {/* Headline */}
                    <h2
                        className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight mb-8"
                        data-aos="fade-up"
                        data-aos-delay="100"
                        data-aos-duration="650"
                    >
                        Kami Hanya Buka 1 Cabang<br />di Tiap Kota.
                    </h2>

                    {/* Deskripsi */}
                    <p
                        className="text-neutral-300 text-sm leading-relaxed mb-10 text-center"
                        data-aos="fade-up"
                        data-aos-delay="180"
                        data-aos-duration="650"
                    >
                        Satu kota, satu partner. Kami mencari mitra dengan lokasi strategis dan visi
                        yang sejalan untuk membangun brand kecantikan yang elegan dan terpercaya.
                        Jangan sampai slot kota Anda diambil lebih dulu oleh orang lain.
                    </p>

                    {/* CTA Button */}
                    <div
                        data-aos="fade-up"
                        data-aos-delay="260"
                        data-aos-duration="600"
                    >
                        <a
                            href={ctaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2
                                       bg-nude hover:bg-nude-hover text-white
                                       text-xs sm:text-sm font-bold tracking-[0.15em] uppercase
                                       px-8 sm:px-10 py-4 sm:py-5
                                       transition-all duration-300
                                       shadow-[0_0_40px_rgba(196,154,108,0.25)]
                                       hover:shadow-[0_0_60px_rgba(196,154,108,0.40)]
                                       hover:-translate-y-0.5
                                       w-full sm:w-auto"
                        >
                            AJUKAN KERJASAMA SEKARANG — GRATIS KONSULTASI
                        </a>

                        {/*
                         * Micro-copy: warna putih opacity 88%, ukuran 15px, text-shadow halus
                         * Pastikan kontras ≥4.5:1 di atas overlay gelap (bg-black/72+)
                         */}
                        <p
                            className="mt-5 text-[15px] leading-[1.6] max-w-[520px] mx-auto
                                       text-white/[.88]"
                            style={{ textShadow: '0 1px 12px rgba(0,0,0,.6)' }}
                        >
                            Tanpa komitmen di awal. Mari diskusi dan hitung proyeksinya bersama—jika
                            cocok kita jalan, jika belum tetap menjalin relasi.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
