/**
 * useContactSettings
 * ------------------
 * Shared hook untuk membaca & menyimpan pengaturan kontak (nomor WA per departemen)
 * menggunakan localStorage sebagai state persisten di sisi klien.
 *
 * Key yang digunakan:
 *   gsu_wa_beauty_purwokerto → WhatsApp Admin Jasa Kecantikan Purwokerto
 *   gsu_wa_beauty_cilacap    → WhatsApp Admin Jasa Kecantikan Cilacap
 *   gsu_wa_distrib           → WhatsApp Admin Distributor / Owner
 */

const KEYS = {
  beautyPurwokerto: 'gsu_wa_beauty_purwokerto',
  beautyCilacap: 'gsu_wa_beauty_cilacap',
  beautyLegacy: 'gsu_wa_beauty',
  distributor: 'gsu_wa_distrib',
};

const DEFAULTS = {
  beautyPurwokerto: '+6281326121816',
  beautyCilacap: '+628112745110',
  distributor: '+6281325073639',
};

/** Baca pengaturan kontak dari localStorage. */
export function getContactSettings() {
  return {
    waBeautyPurwokerto:
      localStorage.getItem(KEYS.beautyPurwokerto) ||
      localStorage.getItem(KEYS.beautyLegacy) ||
      DEFAULTS.beautyPurwokerto,
    waBeautyCilacap: localStorage.getItem(KEYS.beautyCilacap) || DEFAULTS.beautyCilacap,
    waDistributor: localStorage.getItem(KEYS.distributor) || DEFAULTS.distributor,
  };
}

/** Simpan pengaturan kontak ke localStorage. */
export function saveContactSettings({ waBeautyPurwokerto, waBeautyCilacap, waDistributor }) {
  if (waBeautyPurwokerto !== undefined) {
    localStorage.setItem(KEYS.beautyPurwokerto, waBeautyPurwokerto.trim());
  }
  if (waBeautyCilacap !== undefined) {
    localStorage.setItem(KEYS.beautyCilacap, waBeautyCilacap.trim());
  }
  if (waDistributor !== undefined) {
    localStorage.setItem(KEYS.distributor, waDistributor.trim());
  }
}

/**
 * Bersihkan nomor WA agar valid untuk deep-link wa.me
 * Contoh: "+62 812-3456-7890" → "628123456789"
 */
export function sanitizeWANumber(raw) {
  return raw.replace(/[^0-9]/g, '');
}

/**
 * Buat URL WhatsApp dengan pesan default.
 * @param {string} waNumber  - Nomor WA mentah (boleh ada spasi/tanda baca)
 * @param {string} message   - Pesan yang akan dikirim
 */
export function buildWALink(waNumber, message = '') {
  const num = sanitizeWANumber(waNumber);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${num}${encoded ? `?text=${encoded}` : ''}`;
}
