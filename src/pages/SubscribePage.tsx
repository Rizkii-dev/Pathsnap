import React, { useState } from 'react';
import { Check, CreditCard, Smartphone, Wallet } from 'lucide-react';

type PaymentMethod = 'qris' | 'ewallet' | 'card';

const methods: { id: PaymentMethod; label: string; detail: string; icon: React.ReactNode }[] = [
  { id: 'qris', label: 'QRIS', detail: 'Pindai kode QR simulasi', icon: <Wallet size={20} /> },
  { id: 'ewallet', label: 'E-wallet', detail: 'GoPay, OVO, atau DANA (demo)', icon: <Smartphone size={20} /> },
  { id: 'card', label: 'Kartu debit/kredit', detail: 'Pembayaran kartu simulasi', icon: <CreditCard size={20} /> },
];

const SubscribePage: React.FC = () => {
  const [method, setMethod] = useState<PaymentMethod>('qris');
  const [paid, setPaid] = useState(false);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-teal-700 font-semibold mb-2">LANGGANAN PATHSNAP</p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Mulai rencanakan perjalananmu</h1>
          <p className="text-gray-600 mt-3">Pilih paket bulanan dan selesaikan pembayaran demo.</p>
        </div>

        <div className="grid md:grid-cols-5 gap-6 items-start">
          <section className="md:col-span-2 bg-gradient-to-br from-teal-700 to-teal-900 rounded-2xl p-7 text-white shadow-lg">
            <span className="text-sm text-teal-100">Paket Bulanan</span>
            <div className="mt-3 flex items-baseline gap-2"><span className="text-4xl font-bold">Rp20.000</span><span className="text-teal-100">/ bulan</span></div>
            <p className="text-teal-100 mt-3">Dapatkan semua yang kamu butuhkan untuk menyusun perjalanan.</p>
            <ul className="mt-7 space-y-4">
              {['Buat rute perjalanan personal', 'Temukan akomodasi dan atraksi', 'Lihat itinerary dan perkiraan biaya'].map(item => (
                <li key={item} className="flex gap-3 items-start"><Check size={19} className="text-teal-200 mt-0.5 shrink-0" /><span>{item}</span></li>
              ))}
            </ul>
            <p className="mt-8 pt-5 border-t border-white/20 text-sm text-teal-100">Perpanjangan bulanan bisa dibatalkan kapan saja.</p>
          </section>

          <section className="md:col-span-3 bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
            {paid ? (
              <div className="py-10 text-center" role="status">
                <div className="w-16 h-16 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center mx-auto mb-5"><Check size={32} /></div>
                <h2 className="text-2xl font-bold text-gray-900">Pembayaran demo berhasil!</h2>
                <p className="text-gray-600 mt-2">Langganan simulasi Pathsnap aktif. Tidak ada uang yang ditagihkan.</p>
                <button onClick={() => setPaid(false)} className="mt-6 text-teal-700 font-semibold hover:underline">Kembali ke ringkasan</button>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-gray-900">Pilih metode pembayaran</h2>
                <p className="text-gray-500 text-sm mt-1">Ini hanya simulasi untuk demo, tanpa transaksi sungguhan.</p>
                <div className="mt-6 space-y-3">
                  {methods.map(option => (
                    <button key={option.id} onClick={() => setMethod(option.id)} className={`w-full text-left flex items-center gap-4 rounded-xl border p-4 transition-colors ${method === option.id ? 'border-teal-600 bg-teal-50 ring-1 ring-teal-600' : 'border-gray-200 hover:border-teal-300'}`}>
                      <span className="text-teal-700">{option.icon}</span>
                      <span className="flex-1"><span className="block font-semibold text-gray-900">{option.label}</span><span className="block text-sm text-gray-500">{option.detail}</span></span>
                      <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${method === option.id ? 'border-teal-600' : 'border-gray-300'}`}>{method === option.id && <span className="w-2 h-2 rounded-full bg-teal-600" />}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-7 border-t border-gray-100 pt-5 flex justify-between text-gray-700"><span>Total hari ini</span><span className="font-bold text-gray-900">Rp20.000</span></div>
                <button onClick={() => setPaid(true)} className="w-full mt-5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg py-3 transition-colors">Bayar Rp20.000 (Demo)</button>
                <p className="text-xs text-center text-gray-400 mt-4">Mode demo · Tidak terhubung ke penyedia pembayaran</p>
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default SubscribePage;
