import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Transaksi from './pages/Transaksi'

const DATA_AWAL = [
  { id: 1, tanggal: '2026-12-01', jenis: 'pemasukan', kategori: 'Kiriman orang tua', nominal: 1500000, metode: 'Transfer', catatan: 'Kiriman bulanan' },
  { id: 2, tanggal: '2026-12-02', jenis: 'pengeluaran', kategori: 'Makan', nominal: 25000, metode: 'Tunai', catatan: 'Makan siang di warteg' },
  { id: 3, tanggal: '2026-12-03', jenis: 'pengeluaran', kategori: 'Listrik', nominal: 50000, metode: 'E-wallet', catatan: 'Token listrik kos' },
  { id: 4, tanggal: '2026-12-04', jenis: 'pengeluaran', kategori: 'Laundry', nominal: 35000, metode: 'Tunai', catatan: 'Laundry mingguan' },
  { id: 5, tanggal: '2026-12-05', jenis: 'pemasukan', kategori: 'Freelance', nominal: 200000, metode: 'E-wallet', catatan: 'Desain poster' },
]

const BATAS_AWAL = {
  Makan: '600000',
  Minuman: '200000',
  Transport: '250000',
  Listrik: '150000',
  Laundry: '150000',
  Lainnya: '200000',
}

const TAGIHAN_AWAL = [
  { id: 101, nama: 'Bayar Kos Bulan 1', tanggalJatuhTempo: '2026-12-01', nominal: 850000, lunas: false },
  { id: 102, nama: 'Bayar Listrik Kos', tanggalJatuhTempo: '2026-12-10', nominal: 100000, lunas: false },
]

function App() {
  const [daftarTransaksi, setDaftarTransaksi] = useState(DATA_AWAL)
  const [batasAnggaran, setBatasAnggaran] = useState(BATAS_AWAL)
  const [daftarTagihan, setDaftarTagihan] = useState(TAGIHAN_AWAL)

  function tambahTransaksi(transaksiBaru) {
    setDaftarTransaksi([...daftarTransaksi, { ...transaksiBaru, id: Date.now() }])
  }

  function hapusTransaksi(id) {
    setDaftarTransaksi(daftarTransaksi.filter((t) => t.id !== id))
  }

  function handleUbahBatas(kategori, nilaiBaru) {
    setBatasAnggaran({ ...batasAnggaran, [kategori]: nilaiBaru })
  }

  function tambahTagihan(tagihanBaru) {
    setDaftarTagihan([...daftarTagihan, { ...tagihanBaru, id: Date.now() }])
  }

  function toggleLunasTagihan(id) {
    setDaftarTagihan(
      daftarTagihan.map((item) => (item.id === id ? { ...item, lunas: !item.lunas } : item))
    )
  }

  function hapusTagihan(id) {
    setDaftarTagihan(daftarTagihan.filter((item) => item.id !== id))
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={
            <Dashboard
              daftarTransaksi={daftarTransaksi}
              batasAnggaran={batasAnggaran}
              onUbahBatas={handleUbahBatas}
              daftarTagihan={daftarTagihan}
              onTambahTagihan={tambahTagihan}
              onToggleLunas={toggleLunasTagihan}
              onHapusTagihan={hapusTagihan}
            />
          }
        />
        <Route
          path="transaksi"
          element={
            <Transaksi
              daftar={daftarTransaksi}
              onTambah={tambahTransaksi}
              onHapus={hapusTransaksi}
            />
          }
        />
      </Route>
    </Routes>
  )
}

export default App