import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

const filterOptions = ["Semua", "Hari Ini", "Tunai", "QRIS", "Transfer"];

const metodeColor = {
    Tunai: { text: "text-[#4aef88]", bg: "bg-[#4aef88]/10 border-[#4aef88]/30" },
    QRIS: { text: "text-[#a78bfa]", bg: "bg-[#a78bfa]/10 border-[#a78bfa]/30" },
    Transfer: { text: "text-[#38bdf8]", bg: "bg-[#38bdf8]/10 border-[#38bdf8]/30" },
};

function ConfirmModal({ isOpen, onClose, onConfirm, title, message }) {
    if (!isOpen) return null;
    return (
        <>
            <div className="fixed inset-0 bg-black/80 z-[100] backdrop-blur-sm animate-fade-in" onClick={onClose} />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-sm bg-[#111] border border-[#1e1e1e] rounded-3xl p-6 z-[110] animate-zoom-in">
                <div className="w-16 h-16 bg-[#c0392b]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5">
                        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                </div>
                <h3 className="text-white text-lg font-bold text-center mb-2">{title}</h3>
                <p className="text-gray-500 text-sm text-center mb-6">{message}</p>
                <div className="grid grid-cols-2 gap-3">
                    <button onClick={onClose} className="bg-[#1e1e1e] border border-[#2a2a2a] text-gray-400 font-bold py-3.5 rounded-xl text-sm">Batal</button>
                    <button onClick={onConfirm} className="bg-[#c0392b] text-white font-bold py-3.5 rounded-xl text-sm shadow-lg shadow-[#c0392b]/20">Konfirmasi</button>
                </div>
            </div>
        </>
    );
}

function ImageModal({ isOpen, onClose, imageUrl }) {
    if (!isOpen) return null;
    return (
        <>
            <div className="fixed inset-0 bg-black/90 z-[100] backdrop-blur-md animate-fade-in" onClick={onClose} />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] max-w-lg z-[110] animate-zoom-in">
                <div className="relative bg-[#111] rounded-3xl overflow-hidden border border-[#1e1e1e] shadow-2xl">
                    <div className="p-4 border-b border-[#1e1e1e] flex justify-between items-center">
                        <p className="text-white text-sm font-bold">Bukti Pembayaran</p>
                        <button onClick={onClose} className="w-8 h-8 bg-[#1e1e1e] rounded-lg flex items-center justify-center">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.5">
                                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>
                    <div className="p-2 bg-[#0a0a0a]">
                        <img 
                            src={imageUrl} 
                            alt="Bukti Transfer" 
                            className="w-full h-auto max-h-[70vh] object-contain rounded-xl"
                            onError={(e) => {
                                e.target.src = "https://placehold.co/600x400/111/666?text=Gambar+Tidak+Ditemukan";
                            }}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

export default function Transaksi() {
    const navigate = useNavigate();
    const [activeFilter, setActiveFilter] = useState("Semua");
    const [search, setSearch] = useState("");
    const [showSearch, setShowSearch] = useState(false);
    const [loading, setLoading] = useState(true);
    const [transaksi, setTransaksi] = useState([]);
    
    // Modals state
    const [confirmModal, setConfirmModal] = useState({ isOpen: false, id: null, nama: "" });
    const [imageModal, setImageModal] = useState({ isOpen: false, url: "" });

    const fetchTransaksi = async () => {
        setLoading(true);
        try {
            const response = await api.get("/transactions");
            const mapped = response.data.map(t => ({
                ...t,
                noMember: t.no_member
            }));
            setTransaksi(mapped);
        } catch (err) {
            console.error("Gagal mengambil data transaksi:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransaksi();
    }, []);

    const today = new Date().toISOString().split("T")[0];

    const filtered = useMemo(() => {
        return transaksi.filter((t) => {
            const matchSearch =
                (t.nama || "").toLowerCase().includes(search.toLowerCase()) ||
                (t.noMember || "").toLowerCase().includes(search.toLowerCase());
            if (activeFilter === "Semua") return matchSearch;
            if (activeFilter === "Hari Ini") return t.tanggal === today && matchSearch;
            if (activeFilter === "Tunai") return t.metode === "Tunai" && matchSearch;
            if (activeFilter === "QRIS") return t.metode === "QRIS" && matchSearch;
            if (activeFilter === "Transfer") return t.metode === "Transfer" && matchSearch;
            return matchSearch;
        });
    }, [transaksi, search, activeFilter]);

    const handleConfirmPayment = async () => {
        try {
            await api.put(`/transactions/${confirmModal.id}`, { status: "lunas" });
            setConfirmModal({ isOpen: false, id: null, nama: "" });
            fetchTransaksi();
        } catch (err) {
            console.error(err);
            alert("Gagal konfirmasi pembayaran");
        }
    };

    const formatRupiah = (amount) =>
        new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(amount);

    const formatTanggal = (dateStr) =>
        new Date(dateStr).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

    if (loading) {
        return (
            <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">
                <div className="bg-[#111] px-5 pt-12 pb-4 border-b border-[#1e1e1e]">
                    <div className="h-8 w-32 bg-[#1e1e1e] rounded animate-pulse" />
                </div>
                <div className="px-4 mt-4 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                        <div className="h-24 bg-[#111] border border-[#1e1e1e] rounded-2xl animate-pulse" />
                        <div className="h-24 bg-[#111] border border-[#1e1e1e] rounded-2xl animate-pulse" />
                    </div>
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-40 bg-[#111] border border-[#1e1e1e] rounded-2xl animate-pulse" />
                    ))}
                </div>
            </div>
        );
    }

    const totalPendapatan = filtered.reduce((sum, t) => sum + (Number(t.jumlah) || 0), 0);
    const pendapatanHariIni = transaksi
        .filter((t) => t.tanggal === today)
        .reduce((sum, t) => sum + (Number(t.jumlah) || 0), 0);

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">

            {/* Header */}
            <div className="bg-[#111] px-5 pt-12 pb-4 border-b border-[#1e1e1e]">
                {showSearch ? (
                    <div className="flex items-center gap-3">
                        <div className="flex-1 bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-2.5 flex items-center gap-2 focus-within:border-[#c0392b] transition-colors">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input autoFocus type="text" placeholder="Cari nama atau nomor member..."
                                value={search} onChange={(e) => setSearch(e.target.value)}
                                className="bg-transparent text-white text-sm flex-1 outline-none placeholder-gray-600"
                            />
                        </div>
                        <button onClick={() => { setShowSearch(false); setSearch(""); }} className="text-gray-400 text-sm">
                            Batal
                        </button>
                    </div>
                ) : (
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">Admin Panel</p>
                            <p className="text-white text-lg font-bold">Transaksi</p>
                        </div>
                        <button onClick={() => setShowSearch(true)}
                            className="w-9 h-9 bg-[#1e1e1e] border border-[#2a2a2a] rounded-xl flex items-center justify-center"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>

            <div className="px-4 mt-4 space-y-3">

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4">
                        <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Total Transaksi</p>
                        <p className="text-white text-3xl font-bold leading-none">{transaksi.length}</p>
                        <p className="text-[#4aef88] text-xs mt-2">{transaksi.filter(t => t.tanggal === today).length} hari ini</p>
                    </div>
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4">
                        <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Pendapatan Hari Ini</p>
                        <p className="text-white text-lg font-bold leading-none mt-1">
                            {formatRupiah(pendapatanHariIni)}
                        </p>
                        <p className="text-[#f39c12] text-xs mt-2">Total: {formatRupiah(transaksi.reduce((s, t) => s + (Number(t.jumlah) || 0), 0))}</p>
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-2 overflow-x-auto pb-1">
                    {filterOptions.map((f) => (
                        <button key={f} onClick={() => setActiveFilter(f)}
                            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${activeFilter === f
                                ? "bg-[#c0392b] text-white"
                                : "bg-[#1e1e1e] border border-[#2a2a2a] text-gray-500"
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Total filtered */}
                {activeFilter !== "Semua" && (
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-xl px-4 py-2.5 flex justify-between items-center">
                        <p className="text-gray-500 text-xs">{filtered.length} transaksi ditemukan</p>
                        <p className="text-white text-xs font-bold">{formatRupiah(totalPendapatan)}</p>
                    </div>
                )}

                {/* Transaksi List */}
                {filtered.length === 0 ? (
                    <div className="text-center py-10">
                        <p className="text-gray-600 text-sm">Tidak ada transaksi ditemukan</p>
                    </div>
                ) : (
                    filtered.map((t) => {
                        const mc = metodeColor[t.metode] || metodeColor.Tunai;
                        return (
                            <div key={t.id} className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4">

                                {/* Top Row */}
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-[#c0392b] rounded-xl flex items-center justify-center flex-shrink-0">
                                            <span className="text-white text-sm font-bold">{t.nama?.charAt(0)}</span>
                                        </div>
                                        <div>
                                            <p className="text-white text-sm font-bold">{t.nama}</p>
                                            <p className="text-gray-600 text-xs mt-0.5">{t.noMember}</p>
                                        </div>
                                    </div>
                                    <div className={`rounded-lg px-2.5 py-1 text-xs font-bold border ${mc.bg} ${mc.text}`}>
                                        {t.metode}
                                    </div>
                                </div>

                                {/* Info Grid */}
                                <div className="grid grid-cols-3 gap-2 mb-3">
                                    <div className="bg-[#1a1a1a] rounded-xl p-2.5">
                                        <p className="text-gray-600 text-xs mb-1">Paket</p>
                                        <p className="text-white text-xs font-semibold">{t.paket}</p>
                                    </div>
                                    <div className="bg-[#1a1a1a] rounded-xl p-2.5">
                                        <p className="text-gray-600 text-xs mb-1">Tanggal</p>
                                        <p className="text-white text-xs font-semibold">{formatTanggal(t.tanggal)}</p>
                                    </div>
                                    <div className="bg-[#1a1a1a] rounded-xl p-2.5">
                                        <p className="text-gray-600 text-xs mb-1">Status</p>
                                        <p className={`text-xs font-semibold capitalize ${t.status === "lunas" ? "text-[#4aef88]" : t.status === "pending" ? "text-[#f39c12]" : "text-red-500"}`}>
                                            {t.status}
                                        </p>
                                    </div>
                                </div>

                                {/* Amount & Actions */}
                                <div className="bg-[#1a1a1a] rounded-xl px-4 py-3 flex justify-between items-center gap-4">
                                    <div className="flex-1">
                                        <p className="text-gray-500 text-[10px] uppercase tracking-wider">Total Pembayaran</p>
                                        <p className="text-white text-sm font-bold">{formatRupiah(t.jumlah)}</p>
                                    </div>
                                    
                                    {t.status === "pending" && (
                                        <div className="flex gap-2">
                                            {t.bukti_pembayaran && (
                                                <button
                                                    onClick={() => setImageModal({ isOpen: true, url: `${api.defaults.baseURL.replace('/api', '')}/storage/transactions/${t.bukti_pembayaran}` })}
                                                    className="bg-[#1a1a1a] border border-[#2a2a2a] text-gray-400 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2"
                                                >
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                                                    </svg>
                                                    Bukti SS
                                                </button>
                                            )}
                                            <button
                                                onClick={() => setConfirmModal({ isOpen: true, id: t.id, nama: t.nama })}
                                                className="bg-[#c0392b] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-transform active:scale-95 shadow-lg shadow-[#c0392b]/20"
                                            >
                                                Konfirmasi
                                            </button>
                                        </div>
                                    )}
                                </div>

                            </div>
                        );
                    })
                )}

            </div>

            {/* Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#111]/80 backdrop-blur-xl border-t border-[#1e1e1e] px-4 py-4 flex justify-around items-center z-50">
                <button onClick={() => navigate("/admin/dashboard")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                        <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Dashboard</span>
                </button>
                <button onClick={() => navigate("/admin/member")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Member</span>
                </button>
                <button className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="3" width="6" height="4" rx="1" /><rect x="9" y="3" width="13" height="4" rx="1" />
                        <rect x="2" y="10" width="6" height="4" rx="1" /><rect x="9" y="10" width="13" height="4" rx="1" />
                        <rect x="2" y="17" width="6" height="4" rx="1" /><rect x="9" y="17" width="13" height="4" rx="1" />
                    </svg>
                    <span className="text-[#c0392b] text-[9px] font-black tracking-widest uppercase">Transaksi</span>
                </button>
                <button onClick={() => navigate("/admin/scan")} className="flex flex-col items-center gap-1.5">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                        <line x1="8" y1="12" x2="16" y2="12" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Scan</span>
                </button>
                <button onClick={() => navigate("/admin/profil")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Profil</span>
                </button>
            </div>

            {/* Modals */}
            <ConfirmModal 
                isOpen={confirmModal.isOpen}
                onClose={() => setConfirmModal({ isOpen: false, id: null, nama: "" })}
                onConfirm={handleConfirmPayment}
                title="Konfirmasi Pembayaran"
                message={`Apakah Anda yakin ingin mengonfirmasi pembayaran dari ${confirmModal.nama}? Membership akan langsung aktif.`}
            />

            <ImageModal 
                isOpen={imageModal.isOpen}
                onClose={() => setImageModal({ isOpen: false, url: "" })}
                imageUrl={imageModal.url}
            />

        </div>
    );
}