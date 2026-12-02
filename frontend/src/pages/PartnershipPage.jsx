import React, { useEffect, useCallback, useRef } from 'react';
import AOS from 'aos';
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
 * Revisi 3:
 *   - Hero: Cabang B (studio-shofi.png 382x510 px, latar blur dekoratif + foto tajam max 382px)
 *   - Model 01 & 02: foto baru sesuai tema + tombol pill ukuran konten
 *   - Animasi Model 01 & 02: hanya elemen kecil (fade-up 16px, max delay 240ms),
 *     foto hanya fade opacity + hover scale(1.04) pada desktop
 *   - Closing: foto rule-of-thirds + overlay gelap + scrim radial lokal
 */

// ─── Framer Motion helper (hero saja) ────────────────────────────────────────
const heroStagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};
const heroFadeUp = {
    hidden: { opacity: 0, y: 24 },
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
                inline-flex items-center justify-center w-auto text-center
                font-semibold tracking-[0.2em] uppercase rounded-full
                bg-white text-charcoal hover:bg-neutral-200
                transition-all duration-300 shadow-md hover:scale-105
                ${large
                    ? 'px-10 sm:px-12 py-4 sm:py-5 text-xs sm:text-sm'
                    : 'px-10 py-3.5 text-xs'}
            `}
        >
            {large ? 'AJUKAN KERJASAMA & KONSULTASI GRATIS' : 'AJUKAN KERJASAMA'}
        </a>
    );
}

// ─── Checklist item (poin centang) dengan fade-up ringan ──────────────────────
function CheckItem({ bold, rest, delay = 0 }) {
    return (
        <li
            className="flex items-start gap-3 text-sm"
            data-aos="fade-up"
            data-aos-duration="600"
            data-aos-delay={delay}
            data-aos-offset="0"
            data-aos-anchor-placement="top-bottom"
            data-aos-once="true"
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
    const refreshRaf = useRef(null);

    const handleImageLoad = useCallback(() => {
        if (refreshRaf.current) {
            cancelAnimationFrame(refreshRaf.current);
        }
        refreshRaf.current = requestAnimationFrame(() => {
            AOS.refresh();
        });
    }, []);

    useEffect(() => {
        AOS.refresh();
        return () => {
            if (refreshRaf.current) {
                cancelAnimationFrame(refreshRaf.current);
            }
        };
    }, []);

    const scrollToCTA = () => {
        const el = document.getElementById('partnership-cta');
        if (el) {
            const offset = el.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({ top: offset, behavior: 'smooth' });
        }
    };

    return (
        <div className="partnership-page w-full font-sans bg-charcoal-dark text-white">

            {/* ══════════════════════════════════════════════════════════════════
                1. HERO - Cabang B (studio-shofi.png 382 x 510 px)
                   Latar blur dekoratif dari foto studio yang sama + overlay gelap.
                   Foto tajam ditampilkan maksimal 382 px (tanpa upscale / object-cover).
                   TODO: ganti dengan foto asli resolusi tinggi dari Shofi Eyelash agar hero bisa full-bleed
            ══════════════════════════════════════════════════════════════════ */}
            <section className="relative w-full min-h-[85vh] lg:min-h-screen flex items-center py-24 lg:py-28 overflow-clip bg-charcoal-dark">
                {/* Decorative blurred background */}
                <div className="absolute inset-0 w-full h-full z-0 overflow-hidden" aria-hidden="true">
                    <img
                        src="/images/partnership/studio-shofi.png"
                        alt=""
                        aria-hidden="true"
                        width={382}
                        height={510}
                        className="w-full h-full object-cover object-center scale-[1.2] blur-[28px] brightness-[0.4]"
                        loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/55 to-black/75" />
                </div>

                {/* 2-Column Hero Grid: desktop kiri teks / kanan foto; mobile teks atas / foto bawah */}
                <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">

                    {/* Kiri: Headline, sub-headline, CTA */}
                    <motion.div
                        className="lg:col-span-7 text-center lg:text-left"
                        variants={heroStagger}
                        initial="hidden"
                        animate="show"
                    >
                        <motion.h1
                            variants={heroFadeUp}
                            className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-tight tracking-wide text-white mb-6"
                        >
                            Punya Ruko atau Dana Nganggur?<br />
                            <span className="text-nude">Biar Shofi yang Kerja, Kamu yang Panen.</span>
                        </motion.h1>

                        <motion.p
                            variants={heroFadeUp}
                            className="text-neutral-200 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10"
                        >
                            Peluang kemitraan eksklusif ekspansi Shofi Eyelash. Tanpa perlu paham bisnis
                            kecantikan atau urus operasional. Cukup jadi partner, kami kelola semuanya.
                        </motion.p>

                        <motion.button
                            variants={heroFadeUp}
                            type="button"
                            onClick={scrollToCTA}
                            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-white/80 hover:text-white transition-colors"
                        >
                            <span>LIHAT PELUANG KERJASAMA</span>
                            <ArrowDown size={14} className="animate-bounce" />
                        </motion.button>
                    </motion.div>

                    {/* Kanan: Foto tajam studio asli Shofi (maks 382 x 510 px, tanpa upscale) */}
                    <motion.div
                        className="lg:col-span-5 flex justify-center lg:justify-end"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
                    >
                        <img
                            src="/images/partnership/studio-shofi.png"
                            alt="Interior studio nail art dan foot spa asli Shofi Eyelash"
                            width={382}
                            height={510}
                            fetchPriority="high"
                            loading="eager"
                            onLoad={handleImageLoad}
                            className="w-[min(100%,382px)] max-w-[382px] h-auto rounded-[24px] border border-[#C9A27E]/40 shadow-2xl block mx-auto lg:mx-0"
                        />
                    </motion.div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                2. SPLIT CHECKERBOARD - Model 01 & 02
                   Sel besar grid tetap statis; hanya elemen kecil teks yang
                   dianimasikan dengan fade-up pendek (16px) dan foto hanya
                   fade opacity + hover zoom ringan di desktop.
            ══════════════════════════════════════════════════════════════════ */}
            <section id="partnership-models" aria-label="Model Kerjasama">

                {/* ── BARIS 1: Teks Ruko (kiri) | Foto Ruko (kanan) ─────────── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 overflow-x-clip">

                    {/* Foto Ruko - mobile: order-1, desktop: order-2 (kanan) */}
                    <div className="order-1 lg:order-2 relative min-h-[280px] lg:min-h-[520px] bg-charcoal">
                        {/*
                         * Photo by Jan Tang from Pexels: https://www.pexels.com/photo/colorful-colonial-architecture-in-chinatown-38337217/
                         * Lisensi: Pexels Free (1600x1067, 286 KB)
                         * Alternatif: CK Seng (35372627), CK Seng (34555072)
                         */}
                        <div
                            className="partnership-photo-wrap absolute inset-0 overflow-hidden"
                            data-aos="fade"
                            data-aos-duration="650"
                            data-aos-offset="0"
                            data-aos-anchor-placement="top-bottom"
                            data-aos-once="true"
                        >
                            <img
                                src="/assets/images/partnership/ruko-storefront.jpg"
                                alt="Fasad ruko dua lantai di sudut jalan utama bergaya Asia Tenggara untuk cabang studio Shofi Eyelash"
                                width={1600}
                                height={1067}
                                onLoad={handleImageLoad}
                                className="partnership-photo-zoom w-full h-full object-cover object-center"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/15 pointer-events-none" />
                        </div>
                    </div>

                    {/* Teks Model 01 - mobile: order-2, desktop: order-1 (kiri) */}
                    <div className="order-2 lg:order-1 bg-charcoal flex flex-col justify-center px-10 sm:px-14 lg:px-16 py-16 lg:py-20 min-h-[520px]">

                        {/* Eyebrow */}
                        <span
                            className="text-[9px] font-semibold tracking-[0.3em] uppercase text-nude border border-nude/30 px-3 py-1 w-fit mb-6"
                            data-aos="fade-up"
                            data-aos-duration="600"
                            data-aos-delay="0"
                            data-aos-offset="0"
                            data-aos-anchor-placement="top-bottom"
                            data-aos-once="true"
                        >
                            MODEL 01 · UNTUK PEMILIK RUKO
                        </span>

                        <h2
                            className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-tight mb-6"
                            data-aos="fade-up"
                            data-aos-duration="600"
                            data-aos-delay="60"
                            data-aos-offset="0"
                            data-aos-anchor-placement="top-bottom"
                            data-aos-once="true"
                        >
                            Ruko Kosong Jadi<br />Mesin Uang Bulanan.
                        </h2>

                        {/* Deskripsi */}
                        <p
                            className="text-neutral-400 text-sm leading-relaxed mb-8"
                            data-aos="fade-up"
                            data-aos-duration="600"
                            data-aos-delay="120"
                            data-aos-offset="0"
                            data-aos-anchor-placement="top-bottom"
                            data-aos-once="true"
                        >
                            Jangan biarkan ruko Anda terus menguras biaya perawatan tanpa pemasukan.
                            Kami sulap properti Anda menjadi studio eyelash premium dengan sistem{' '}
                            <span className="text-white font-semibold">Bagi Hasil Omzet</span>, jauh
                            lebih menguntungkan daripada sewa biasa.
                        </p>

                        {/* Yang Anda Dapat */}
                        <div className="mb-8">
                            <p
                                className="text-[10px] font-semibold tracking-[0.2em] uppercase text-nude/70 mb-4"
                                data-aos="fade-up"
                                data-aos-duration="600"
                                data-aos-delay="180"
                                data-aos-offset="0"
                                data-aos-anchor-placement="top-bottom"
                                data-aos-once="true"
                            >
                                YANG ANDA DAPAT
                            </p>
                            <ul className="space-y-3">
                                <CheckItem
                                    bold="Bagi Hasil Omzet:"
                                    rest=" Potensi profit ikut naik saat studio ramai, bukan sekadar harga sewa mati."
                                    delay={0}
                                />
                                <CheckItem
                                    bold="Nol Modal & Terima Beres:"
                                    rest=" Renovasi, peralatan, karyawan, hingga promosi 100% kami yang urus."
                                    delay={60}
                                />
                                <CheckItem
                                    bold="Aset Terawat:"
                                    rest=" Properti Anda terjaga kebersihannya dan nilai investasinya ikut naik."
                                    delay={120}
                                />
                                <CheckItem
                                    bold="Laporan Transparan:"
                                    rest=" Pantau omzet langsung dari sistem kasir kapan saja."
                                    delay={180}
                                />
                            </ul>
                        </div>

                        {/* Callout - SYARAT RUKO */}
                        <div
                            className="border-l-2 border-nude pl-4 py-2 mb-2"
                            data-aos="fade-up"
                            data-aos-duration="600"
                            data-aos-delay="240"
                            data-aos-offset="0"
                            data-aos-anchor-placement="top-bottom"
                            data-aos-once="true"
                        >
                            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-nude mb-1">
                                SYARAT RUKO
                            </p>
                            <p className="text-sm text-neutral-300 leading-relaxed">
                                Lokasi strategis di pinggir jalan utama dengan luas minimal 100 m².
                            </p>
                        </div>

                        <div
                            className="self-start mt-8"
                            data-aos="fade-up"
                            data-aos-duration="600"
                            data-aos-delay="240"
                            data-aos-offset="0"
                            data-aos-anchor-placement="top-bottom"
                            data-aos-once="true"
                        >
                            <AjukanBtn ctaUrl={ctaUrl} />
                        </div>
                    </div>
                </div>

                {/* ── BARIS 2: Foto Dana (kiri) | Teks Dana (kanan) ─────────── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 overflow-x-clip">

                    {/* Foto investor planning - mobile: order-1, desktop: order-1 (kiri) */}
                    <div className="order-1 relative min-h-[280px] lg:min-h-[520px] bg-charcoal-dark">
                        {/*
                         * Photo by Mikhail Nilov from Pexels: https://www.pexels.com/photo/photograph-of-colleagues-8101927/
                         * Lisensi: Pexels Free (1600x1067, 142 KB)
                         * Alternatif: Felicity Tai (7964538), RDNE Stock project (5921491)
                         */}
                        <div
                            className="partnership-photo-wrap absolute inset-0 overflow-hidden"
                            data-aos="fade"
                            data-aos-duration="650"
                            data-aos-offset="0"
                            data-aos-anchor-placement="top-bottom"
                            data-aos-once="true"
                        >
                            <img
                                src="/assets/images/partnership/investor-planning.jpg"
                                alt="Dua pebisnis wanita Asia berdiskusi meninjau rencana investasi dan laporan keuangan di meja kantor"
                                width={1600}
                                height={1067}
                                onLoad={handleImageLoad}
                                className="partnership-photo-zoom w-full h-full object-cover object-center"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/15 pointer-events-none" />
                        </div>
                    </div>

                    {/* Teks Model 02 - mobile: order-2, desktop: order-2 (kanan) */}
                    <div className="order-2 bg-charcoal-dark flex flex-col justify-center px-10 sm:px-14 lg:px-16 py-16 lg:py-20 min-h-[520px]">

                        {/* Eyebrow */}
                        <span
                            className="text-[9px] font-semibold tracking-[0.3em] uppercase text-nude border border-nude/30 px-3 py-1 w-fit mb-6"
                            data-aos="fade-up"
                            data-aos-duration="600"
                            data-aos-delay="0"
                            data-aos-offset="0"
                            data-aos-anchor-placement="top-bottom"
                            data-aos-once="true"
                        >
                            MODEL 02 · UNTUK PEMILIK DANA
                        </span>

                        <h2
                            className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-tight mb-6"
                            data-aos="fade-up"
                            data-aos-duration="600"
                            data-aos-delay="60"
                            data-aos-offset="0"
                            data-aos-anchor-placement="top-bottom"
                            data-aos-once="true"
                        >
                            Punya Dana? Ikut Punya Bisnis<br />Kecantikan Tanpa Harus<br />Jadi Bos Salon.
                        </h2>

                        {/* Deskripsi */}
                        <p
                            className="text-neutral-400 text-sm leading-relaxed mb-8"
                            data-aos="fade-up"
                            data-aos-duration="600"
                            data-aos-delay="120"
                            data-aos-offset="0"
                            data-aos-anchor-placement="top-bottom"
                            data-aos-once="true"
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
                                data-aos-duration="600"
                                data-aos-delay="180"
                                data-aos-offset="0"
                                data-aos-anchor-placement="top-bottom"
                                data-aos-once="true"
                            >
                                KENAPA SHOFI BEDA DARI INVESTASI LAIN?
                            </p>
                            <ul className="space-y-3">
                                <CheckItem
                                    bold="Sistem Sudah Terbukti:"
                                    rest=" Bukan mulai dari nol; cabang baru tinggal menduplikasi brand, SOP, dan basis pelanggan setia Shofi di Wonogiri."
                                    delay={0}
                                />
                                <CheckItem
                                    bold="Perputaran Uang Cepat:"
                                    rest=" Layanan eyelash memiliki tingkat repeat order tinggi setiap 2 hingga 3 minggu sekali, bukan bisnis musiman."
                                    delay={60}
                                />
                                <CheckItem
                                    bold="Alokasi Aset Jelas:"
                                    rest=" Dana Anda dialokasikan langsung pada aset fisik, yaitu renovasi studio, peralatan premium, dan stok produk."
                                    delay={120}
                                />
                                <CheckItem
                                    bold="Risiko Terukur & Transparan:"
                                    rest=" Dapatkan proyeksi omzet, perhitungan titik impas (BEP), dan skema bagi hasil yang jelas sebelum berinvestasi."
                                    delay={180}
                                />
                            </ul>
                        </div>

                        <div
                            className="self-start mt-8"
                            data-aos="fade-up"
                            data-aos-duration="600"
                            data-aos-delay="240"
                            data-aos-offset="0"
                            data-aos-anchor-placement="top-bottom"
                            data-aos-once="true"
                        >
                            <AjukanBtn ctaUrl={ctaUrl} />
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════════════
                3. SKEMA SEDERHANA - band penuh lebar
            ══════════════════════════════════════════════════════════════════ */}
            <section className="bg-black py-16 md:py-20 px-4">
                <div className="max-w-5xl mx-auto">
                    <p
                        className="text-center text-[10px] font-semibold tracking-[0.35em] uppercase text-nude mb-12"
                        data-aos="fade-up"
                        data-aos-duration="600"
                        data-aos-offset="0"
                        data-aos-anchor-placement="top-bottom"
                        data-aos-once="true"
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
                                    data-aos-delay={i * 60}
                                    data-aos-duration="600"
                                    data-aos-offset="0"
                                    data-aos-anchor-placement="top-bottom"
                                    data-aos-once="true"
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
                                        data-aos-delay={i * 60 + 30}
                                        data-aos-duration="500"
                                        data-aos-offset="0"
                                        data-aos-anchor-placement="top-bottom"
                                        data-aos-once="true"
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
                   Foto rule-of-thirds (subjek di kiri & kanan, area tengah tenang)
                   + overlay dasar + scrim radial lokal di belakang blok teks
                   agar seluruh chip, headline, deskripsi, dan micro-copy >= 4.5:1.
            ══════════════════════════════════════════════════════════════════ */}
            <section
                id="partnership-cta"
                className="relative py-20 md:py-32 px-4 text-center overflow-clip bg-charcoal-dark"
            >
                {/* Background photo */}
                <div className="absolute inset-0 w-full h-full z-0">
                    {/*
                     * Photo by Felicity Tai from Pexels: https://www.pexels.com/photo/smiling-people-handshaking-on-street-7964477/
                     * Lisensi: Pexels Free (1600x1067, 208 KB)
                     * Alternatif: Felicity Tai (7963863), Felicity Tai (7964237)
                     * Sama dengan gambar card Partnership di Home - subjek di sisi kiri & kanan
                     * dengan area tengah gelap/teduh agar teks tetap terbaca jelas.
                     */}
                    <img
                        src="/assets/images/partnership/partnership-handshake.jpg"
                        alt="Dua partner bisnis Asia berjabat tangan di depan ruko untuk kemitraan Shofi Eyelash"
                        width={1600}
                        height={1067}
                        onLoad={handleImageLoad}
                        className="w-full h-full object-cover object-[50%_30%]"
                        loading="lazy"
                    />
                    {/* Overlay dasar */}
                    <div className="absolute inset-0 bg-black/65" />
                </div>

                {/* Blok teks dengan scrim radial lokal agar kontras >= 4.5:1 di semua titik */}
                <div
                    className="relative z-10 max-w-2xl mx-auto px-6 py-8 sm:px-10 sm:py-10 rounded-3xl"
                    style={{
                        background:
                            'radial-gradient(ellipse at center, rgba(0,0,0,.75) 0%, rgba(0,0,0,.45) 55%, transparent 100%)',
                    }}
                >
                    {/* Eyebrow chip */}
                    <span
                        className="inline-block text-[10px] font-semibold tracking-[0.3em] uppercase mb-6 px-4 py-1.5 bg-[rgba(20,20,20,0.75)] text-[#DFB88E] border border-[#C9A27E]/60"
                        data-aos="fade-up"
                        data-aos-duration="600"
                        data-aos-offset="0"
                        data-aos-anchor-placement="top-bottom"
                        data-aos-once="true"
                    >
                        SLOT TERBATAS
                    </span>

                    {/* Headline */}
                    <h2
                        className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight mb-8"
                        style={{ textShadow: '0 2px 14px rgba(0,0,0,.6)' }}
                        data-aos="fade-up"
                        data-aos-delay="60"
                        data-aos-duration="600"
                        data-aos-offset="0"
                        data-aos-anchor-placement="top-bottom"
                        data-aos-once="true"
                    >
                        Kami Hanya Buka 1 Cabang<br />di Tiap Kota.
                    </h2>

                    {/* Deskripsi: putih >= 92% opasitas, >= 16px, text-shadow */}
                    <p
                        className="text-white/[.94] text-base sm:text-[17px] leading-relaxed mb-10 text-center"
                        style={{ textShadow: '0 1px 12px rgba(0,0,0,.6)' }}
                        data-aos="fade-up"
                        data-aos-delay="120"
                        data-aos-duration="600"
                        data-aos-offset="0"
                        data-aos-anchor-placement="top-bottom"
                        data-aos-once="true"
                    >
                        Satu kota, satu partner. Kami mencari mitra dengan lokasi strategis dan visi
                        yang sejalan untuk membangun brand kecantikan yang elegan dan terpercaya.
                        Jangan sampai slot kota Anda diambil lebih dulu oleh orang lain.
                    </p>

                    {/* CTA Button + micro-copy */}
                    <div
                        className="flex flex-col items-center"
                        data-aos="fade-up"
                        data-aos-delay="180"
                        data-aos-duration="600"
                        data-aos-offset="0"
                        data-aos-anchor-placement="top-bottom"
                        data-aos-once="true"
                    >
                        <AjukanBtn ctaUrl={ctaUrl} large />

                        <p
                            className="mt-5 text-[15px] leading-[1.6] max-w-[520px] mx-auto text-white/[.90]"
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
