// Menyusun isian Form Order Singkat menjadi teks pesan WhatsApp.
// fromAd: dibuka dari landing page iklan, supaya chat dari iklan mudah dikenali di WhatsApp.
export const buildOrderMessage = ({ nama, tipe, jenis, deadline, budget, detail }, { fromAd = false } = {}) => {
  const value = (v) => v?.trim() || '-';

  return [
    fromAd ? 'Halo kak, saya lihat iklan dan mau order joki koding.' : 'Halo kak, saya mau order joki koding.',
    '',
    `Nama: ${value(nama)}`,
    `Tipe Project: ${value(tipe)}`,
    `Jenis Project: ${value(jenis)}`,
    `Deadline: ${value(deadline)}`,
    `Budget: ${value(budget)}`,
    `Detail: ${value(detail)}`,
    '',
    'Mohon informasinya, terima kasih!',
  ].join('\n');
};
