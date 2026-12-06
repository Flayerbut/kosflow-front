export function formatRupiah(angka) {
  return 'Rp' + angka.toLocaleString('id-ID')
}

export function formatTanggal(iso) {
  const [tahun, bulan, hari] = iso.split('-')
  return `${hari}-${bulan}-${tahun}`
}

export function hitungTotal(daftar, jenis) {
  return daftar
    .filter((t) => t.jenis === jenis)
    .reduce((jumlah, t) => jumlah + t.nominal, 0)
}

export function hitungSaldo(daftar) {
  return hitungTotal(daftar, 'pemasukan') - hitungTotal(daftar, 'pengeluaran')
}

export function formatInputRibuan(nilai) {
  const digit = String(nilai).replace(/\D/g, '')
  if (digit === '') return ''
  return Number(digit).toLocaleString('id-ID')
}

export function ambilAngka(teks) {
  return Number(String(teks).replace(/\D/g, '')) || 0
}