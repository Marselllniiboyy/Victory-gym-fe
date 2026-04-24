import { useState } from "react";
import { useNavigate } from "react-router-dom";

const DEFAULT_PROFILE = {
    nama: "Made Marsel Biliana Wijaya",
};

const getSavedProfile = () => {
    try {
        const saved = localStorage.getItem("memberProfile");
        return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE;
    } catch {
        return DEFAULT_PROFILE;
    }
};

export default function DashboardMember() {
    const navigate = useNavigate();

    // Baca data dari localStorage agar sinkron dengan halaman Profil
    const [profile] = useState(getSavedProfile);
    const avatar = localStorage.getItem("memberAvatar");

    // Ambil nama depan saja untuk sapaan
    const firstName = profile.nama?.split(" ")[0] ?? "Member";

    // Inisial untuk avatar fallback (maks 2 huruf)
    const initials = profile.nama
        ?.split(" ")
        .slice(0, 2)
        .map((n) => n[0])
        .join("")
        .toUpperCase() ?? "M";

    const recentVisits = [
        { label: "Hari ini", time: "09:32", active: true },
        { label: "Kemarin", time: "07:15", active: false },
        { label: "18 Apr 2026", time: "08:45", active: false },
    ];

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-20">

            {/* Header */}
            <div className="bg-[#111] px-5 pt-12 pb-4 flex items-center justify-between">
                <div>
                    <p className="text-gray-500 text-xs mb-1">Selamat datang,</p>
                    <p className="text-white text-lg font-bold">{firstName} 👋</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 bg-[#c0392b] rounded-full"></div>
                    <div className="w-10 h-10 bg-[#c0392b] rounded-xl overflow-hidden flex items-center justify-center">
                        {avatar ? (
                            <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-white font-bold text-base">{initials}</span>
                        )}
                    </div>
                </div>
            </div>

            <div className="px-4 space-y-3 mt-4">

                {/* Membership Card */}
                <div className="bg-gradient-to-br from-[#c0392b] to-[#7b241c] rounded-2xl p-5 relative overflow-hidden">
                    <div className="absolute -top-5 -right-5 w-24 h-24 bg-white/5 rounded-full"></div>
                    <div className="absolute -bottom-8 right-8 w-20 h-20 bg-white/5 rounded-full"></div>
                    <div className="flex justify-between items-start mb-4 relative z-10">
                        <div>
                            <p className="text-white/60 text-xs uppercase tracking-widest mb-1">Paket Keanggotaan</p>
                            <p className="text-white text-xl font-bold">Bulanan</p>
                        </div>
                        <div className="bg-white/20 rounded-lg px-3 py-1">
                            <p className="text-white text-xs font-semibold">AKTIF</p>
                        </div>
                    </div>
                    <div className="flex justify-between items-end relative z-10">
                        <div>
                            <p className="text-white/60 text-xs mb-1">Berakhir</p>
                            <p className="text-white text-sm font-semibold">20 Mei 2026</p>
                        </div>
                        <div className="text-right">
                            <p className="text-white/60 text-xs mb-1">Sisa hari</p>
                            <p className="text-white text-3xl font-bold leading-none">
                                30 <span className="text-xs font-normal">hari</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#111] rounded-2xl p-4 border border-[#1e1e1e]">
                        <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Total Kunjungan</p>
                        <p className="text-white text-3xl font-bold">48</p>
                        <p className="text-[#c0392b] text-xs mt-1">Bulan ini: 12x</p>
                    </div>
                    <div className="bg-[#111] rounded-2xl p-4 border border-[#1e1e1e]">
                        <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Terakhir Masuk</p>
                        <p className="text-white text-lg font-bold mt-1">Hari ini</p>
                        <p className="text-[#4aef88] text-xs mt-1">09:32 pagi</p>
                    </div>
                </div>

                {/* Quick Menu */}
                <div>
                    <p className="text-gray-500 text-xs uppercase tracking-widest mb-3">Menu Utama</p>
                    <div className="grid grid-cols-2 gap-3">

                        <button
                            onClick={() => navigate("/member/kartu")}
                            className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4 flex flex-col gap-2 text-left hover:border-[#c0392b] transition-colors"
                        >
                            <div className="w-9 h-9 bg-[#1e1e1e] rounded-xl flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 9h6M9 12h6M9 15h4" />
                                </svg>
                            </div>
                            <p className="text-white text-sm font-semibold">Kartu Digital</p>
                            <p className="text-gray-600 text-xs">QR Code kamu</p>
                        </button>

                        <button
                            onClick={() => navigate("/member/progress")}
                            className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4 flex flex-col gap-2 text-left hover:border-[#4aef88] transition-colors"
                        >
                            <div className="w-9 h-9 bg-[#1e1e1e] rounded-xl flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4aef88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                                </svg>
                            </div>
                            <p className="text-white text-sm font-semibold">Progress</p>
                            <p className="text-gray-600 text-xs">Lacak latihanmu</p>
                        </button>

                        <button
                            onClick={() => navigate("/member/trainer")}
                            className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4 flex flex-col gap-2 text-left hover:border-[#4a9eff] transition-colors"
                        >
                            <div className="w-9 h-9 bg-[#1e1e1e] rounded-xl flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a9eff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                            </div>
                            <p className="text-white text-sm font-semibold">Personal Trainer</p>
                            <p className="text-gray-600 text-xs">Booking sesi</p>
                        </button>

                        <button
                            onClick={() => navigate("/member/riwayat")}
                            className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4 flex flex-col gap-2 text-left hover:border-[#f39c12] transition-colors"
                        >
                            <div className="w-9 h-9 bg-[#1e1e1e] rounded-xl flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f39c12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" />
                                    <polyline points="12 6 12 12 16 14" />
                                </svg>
                            </div>
                            <p className="text-white text-sm font-semibold">Riwayat</p>
                            <p className="text-gray-600 text-xs">Kunjungan gym</p>
                        </button>

                    </div>
                </div>

                {/* Recent Visits */}
                <div>
                    <p className="text-gray-500 text-xs uppercase tracking-widest mb-3">Kunjungan Terakhir</p>
                    <div className="bg-[#111] rounded-2xl overflow-hidden border border-[#1e1e1e]">
                        {recentVisits.map((visit, i) => (
                            <div
                                key={i}
                                className={`px-4 py-3 flex justify-between items-center ${i < recentVisits.length - 1 ? "border-b border-[#1a1a1a]" : ""}`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-2 h-2 rounded-full ${visit.active ? "bg-[#4aef88]" : "bg-[#555]"}`}></div>
                                    <p className={`text-sm font-medium ${visit.active ? "text-white" : "text-gray-500"}`}>
                                        {visit.label}
                                    </p>
                                </div>
                                <p className="text-gray-600 text-xs">{visit.time}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Bottom Navigation */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#111] border-t border-[#1e1e1e] px-5 py-3 flex justify-around items-center">
                <button onClick={() => navigate("/member/dashboard")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#c0392b" stroke="#c0392b" strokeWidth="0">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    </svg>
                    <span className="text-[#c0392b] text-xs font-semibold">Home</span>
                </button>
                <button onClick={() => navigate("/member/kartu")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                    </svg>
                    <span className="text-gray-600 text-xs">Kartu</span>
                </button>
                <button onClick={() => navigate("/member/progress")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                    <span className="text-gray-600 text-xs">Progress</span>
                </button>
                <button onClick={() => navigate("/member/profil")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="text-gray-600 text-xs">Profil</span>
                </button>
            </div>

        </div>
    );
}