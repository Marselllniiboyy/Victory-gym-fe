import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const jadwalHariIni = [
    { id: 1, member: "Made Marsel", waktu: "09:00", durasi: "60 menit", status: "selesai" },
    { id: 2, member: "Putu Aldi", waktu: "11:00", durasi: "60 menit", status: "berlangsung" },
    { id: 3, member: "Nyoman Sari", waktu: "14:00", durasi: "90 menit", status: "menunggu" },
];

const statusStyle = {
    selesai: { label: "Selesai", style: "bg-[#4aef88]/10 border border-[#4aef88]/30 text-[#4aef88]" },
    berlangsung: { label: "Berlangsung", style: "bg-[#f39c12]/10 border border-[#f39c12]/30 text-[#f39c12]" },
    menunggu: { label: "Menunggu", style: "bg-[#555]/10 border border-[#555]/30 text-[#888]" },
};

export default function DashboardTrainer() {
    const navigate = useNavigate();
    const [members, setMembers] = useState([]);

    useEffect(() => {
        const saved = localStorage.getItem("victory_gym_members");
        if (saved) setMembers(JSON.parse(saved));
    }, []);

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">

            {/* Header */}
            <div className="bg-[#111] px-5 pt-12 pb-5 border-b border-[#1e1e1e]">
                <div className="flex justify-between items-start mb-5">
                    <div>
                        <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">Personal Trainer</p>
                        <h1 className="text-white text-xl font-bold">Selamat Datang 💪</h1>
                        <p className="text-gray-400 text-sm mt-0.5">Budi Santoso</p>
                    </div>
                    <div className="w-12 h-12 bg-[#c0392b] rounded-2xl flex items-center justify-center">
                        <span className="text-white font-black text-lg">BS</span>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-2">
                    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-3 text-center">
                        <p className="text-white text-xl font-bold">{jadwalHariIni.length}</p>
                        <p className="text-gray-600 text-xs mt-1">Sesi Hari Ini</p>
                    </div>
                    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-3 text-center">
                        <p className="text-white text-xl font-bold">8</p>
                        <p className="text-gray-600 text-xs mt-1">Total Member</p>
                    </div>
                    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-3 text-center">
                        <p className="text-[#4aef88] text-xl font-bold">
                            {jadwalHariIni.filter(j => j.status === "selesai").length}
                        </p>
                        <p className="text-gray-600 text-xs mt-1">Selesai</p>
                    </div>
                </div>
            </div>

            <div className="px-4 mt-4 space-y-4">

                {/* Sesi Aktif */}
                {jadwalHariIni.find(j => j.status === "berlangsung") && (
                    <div className="bg-gradient-to-br from-[#c0392b] to-[#7b241c] rounded-2xl p-4 relative overflow-hidden">
                        <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/5 rounded-full"></div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                            <p className="text-white/70 text-xs uppercase tracking-widest font-semibold">Sesi Berlangsung</p>
                        </div>
                        {jadwalHariIni.filter(j => j.status === "berlangsung").map((sesi) => (
                            <div key={sesi.id}>
                                <p className="text-white text-lg font-bold">{sesi.member}</p>
                                <p className="text-white/70 text-sm">{sesi.waktu} · {sesi.durasi}</p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Jadwal Hari Ini */}
                <div>
                    <div className="flex justify-between items-center mb-3">
                        <p className="text-gray-500 text-xs uppercase tracking-widest">Jadwal Hari Ini</p>
                        <button
                            onClick={() => navigate("/trainer/jadwal")}
                            className="text-[#c0392b] text-xs font-bold"
                        >
                            Lihat Semua
                        </button>
                    </div>
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl overflow-hidden">
                        {jadwalHariIni.map((sesi, i) => (
                            <div
                                key={sesi.id}
                                className={`px-4 py-3 flex justify-between items-center ${i < jadwalHariIni.length - 1 ? "border-b border-[#1a1a1a]" : ""
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 bg-[#1e1e1e] rounded-xl flex items-center justify-center">
                                        <span className="text-white text-xs font-bold">{sesi.member.charAt(0)}</span>
                                    </div>
                                    <div>
                                        <p className="text-white text-sm font-semibold">{sesi.member}</p>
                                        <p className="text-gray-600 text-xs">{sesi.waktu} · {sesi.durasi}</p>
                                    </div>
                                </div>
                                <div className={`rounded-lg px-2.5 py-1 text-xs font-bold ${statusStyle[sesi.status].style}`}>
                                    {statusStyle[sesi.status].label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Menu */}
                <div>
                    <p className="text-gray-500 text-xs uppercase tracking-widest mb-3">Menu</p>
                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={() => navigate("/trainer/jadwal")}
                            className="bg-[#111] border border-[#1e1e1e] hover:border-[#c0392b] rounded-2xl p-4 flex flex-col gap-2 text-left transition-colors"
                        >
                            <div className="w-9 h-9 bg-[#1e1e1e] rounded-xl flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="4" width="18" height="18" rx="2" />
                                    <line x1="16" y1="2" x2="16" y2="6" />
                                    <line x1="8" y1="2" x2="8" y2="6" />
                                    <line x1="3" y1="10" x2="21" y2="10" />
                                </svg>
                            </div>
                            <p className="text-white text-sm font-semibold">Jadwal Sesi</p>
                            <p className="text-gray-600 text-xs">Kelola jadwal latihan</p>
                        </button>

                        <button
                            onClick={() => navigate("/trainer/member")}
                            className="bg-[#111] border border-[#1e1e1e] hover:border-[#4a9eff] rounded-2xl p-4 flex flex-col gap-2 text-left transition-colors"
                        >
                            <div className="w-9 h-9 bg-[#1e1e1e] rounded-xl flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a9eff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                            </div>
                            <p className="text-white text-sm font-semibold">Member Saya</p>
                            <p className="text-gray-600 text-xs">Daftar member aktif</p>
                        </button>

                        <button
                            onClick={() => navigate("/trainer/progress")}
                            className="bg-[#111] border border-[#1e1e1e] hover:border-[#4aef88] rounded-2xl p-4 flex flex-col gap-2 text-left transition-colors"
                        >
                            <div className="w-9 h-9 bg-[#1e1e1e] rounded-xl flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4aef88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                                </svg>
                            </div>
                            <p className="text-white text-sm font-semibold">Progress Member</p>
                            <p className="text-gray-600 text-xs">Catat perkembangan</p>
                        </button>

                        <button
                            onClick={() => navigate("/trainer/profil")}
                            className="bg-[#111] border border-[#1e1e1e] hover:border-[#f39c12] rounded-2xl p-4 flex flex-col gap-2 text-left transition-colors"
                        >
                            <div className="w-9 h-9 bg-[#1e1e1e] rounded-xl flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f39c12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </div>
                            <p className="text-white text-sm font-semibold">Profil Saya</p>
                            <p className="text-gray-600 text-xs">Data & pengaturan</p>
                        </button>
                    </div>
                </div>

                {/* Member Terbaru */}
                {members.length > 0 && (
                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <p className="text-gray-500 text-xs uppercase tracking-widest">Member Terdaftar</p>
                            <button onClick={() => navigate("/trainer/member")} className="text-[#c0392b] text-xs font-bold">
                                Lihat Semua
                            </button>
                        </div>
                        <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl overflow-hidden">
                            {members.slice(0, 3).map((m, i) => (
                                <div key={m.id}
                                    className={`px-4 py-3 flex justify-between items-center ${i < Math.min(members.length, 3) - 1 ? "border-b border-[#1a1a1a]" : ""}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-[#c0392b] rounded-lg flex items-center justify-center">
                                            <span className="text-white text-xs font-bold">{m.nama.charAt(0)}</span>
                                        </div>
                                        <div>
                                            <p className="text-white text-xs font-semibold">{m.nama}</p>
                                            <p className="text-gray-600 text-xs">{m.paket}</p>
                                        </div>
                                    </div>
                                    <div className={`text-xs font-bold px-2.5 py-1 rounded-lg ${m.status === "aktif"
                                            ? "text-[#4aef88] bg-[#4aef88]/10"
                                            : m.status === "hampir"
                                                ? "text-[#f39c12] bg-[#f39c12]/10"
                                                : "text-[#c0392b] bg-[#c0392b]/10"
                                        }`}>
                                        {m.status === "hampir" ? "Hampir" : m.status.charAt(0).toUpperCase() + m.status.slice(1)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>

            {/* Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#111]/80 backdrop-blur-xl border-t border-[#1e1e1e] px-4 py-4 flex justify-around items-center z-50">
                <button className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    </svg>
                    <span className="text-[#c0392b] text-[9px] font-black tracking-widest uppercase">Home</span>
                </button>
                <button onClick={() => navigate("/trainer/jadwal")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Jadwal</span>
                </button>
                <button onClick={() => navigate("/trainer/member")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Member</span>
                </button>
                <button onClick={() => navigate("/trainer/progress")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Progress</span>
                </button>
                <button onClick={() => navigate("/trainer/profil")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Profil</span>
                </button>
            </div>

        </div>
    );
}