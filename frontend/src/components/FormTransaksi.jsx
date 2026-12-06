import { useState } from 'react'
import { formatInputRibuan, ambilAngka } from '../utils/transaksi'

const FORM_KOSONG = {
    tanggal: '',
    jenis: 'pengeluaran',
    kategori: '',
    nominal: '',
    metode: 'Tunai',
    catatan: '',
}

const KATEGORI = ['Kiriman orang tua', 'Freelance', 'Makan', 'Minuman', 'Listrik', 'Laundry', 'Transport', 'Lainnya']

const kelasInput =
    'w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200'

function FormTransaksi({ onTambah }) {
    const [form, setForm] = useState(FORM_KOSONG)
    const [pesanError, setPesanError] = useState('')

    function handleChange(e) {
        const { name, value } = e.target
        const nilaiBaru = name === 'nominal' ? formatInputRibuan(value) : value
        setForm({ ...form, [name]: nilaiBaru })
    }

    function handleSubmit(e) {
        e.preventDefault()

        if (!form.tanggal || !form.kategori || ambilAngka(form.nominal) <= 0) {
            setPesanError('Tanggal, kategori, dan nominal (lebih dari 0) wajib diisi.')
            return
        }

        onTambah({ ...form, nominal: ambilAngka(form.nominal), catatan: form.catatan.trim() })
        setForm(FORM_KOSONG)
        setPesanError('')
    }

    return (
        <form onSubmit={handleSubmit} className="rounded-xl border border-teal-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-lg font-semibold text-teal-800">Tambah Transaksi</h2>

            <div className="space-y-3">
                <div>
                    <label htmlFor="tanggal" className="mb-1 block font-semibold text-teal-900">Tanggal</label>
                    <input type="date" id="tanggal" name="tanggal" value={form.tanggal} onChange={handleChange} className={kelasInput} />
                </div>

                <div>
                    <label htmlFor="jenis" className="mb-1 block font-semibold text-teal-900">Jenis</label>
                    <select id="jenis" name="jenis" value={form.jenis} onChange={handleChange} className={kelasInput}>
                        <option value="pemasukan">Pemasukan</option>
                        <option value="pengeluaran">Pengeluaran</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="kategori" className="mb-1 block font-semibold text-teal-900">Kategori</label>
                    <select id="kategori" name="kategori" value={form.kategori} onChange={handleChange} className={kelasInput}>
                        <option value="">-- Pilih kategori --</option>
                        {KATEGORI.map((k) => (
                            <option key={k} value={k}>{k}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="nominal" className="mb-1 block font-semibold text-teal-900">Nominal (Rp)</label>
                    <input
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        id="nominal"
                        name="nominal"
                        placeholder="Contoh: 25.000"
                        value={form.nominal}
                        onChange={handleChange}
                        className={kelasInput}
                    />
                </div>

                <div>
                    <label htmlFor="metode" className="mb-1 block font-semibold text-teal-900">Metode</label>
                    <select id="metode" name="metode" value={form.metode} onChange={handleChange} className={kelasInput}>
                        <option value="Tunai">Tunai</option>
                        <option value="Transfer">Transfer</option>
                        <option value="E-wallet">E-wallet</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="catatan" className="mb-1 block font-semibold text-teal-900">Catatan</label>
                    <textarea id="catatan" name="catatan" rows="3" placeholder="Contoh: makan siang di warteg" value={form.catatan} onChange={handleChange} className={kelasInput} />
                </div>
            </div>

            {pesanError && <p className="mt-3 text-sm text-red-600">{pesanError}</p>}

            <button type="submit" className="mt-4 w-full rounded-lg bg-teal-700 px-5 py-2 font-semibold text-white hover:bg-teal-800">
                Tambah
            </button>
        </form>
    )
}

export default FormTransaksi