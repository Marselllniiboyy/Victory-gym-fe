import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function MemberTrainer() {
    const navigate = useNavigate();
    const [members, setMembers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [activeFilter, setActiveFilter] = useState("semua");

    useEffect(() => {
        const saved = localStorage.getItem("victory_gym_members");
        if (saved) {
            setMembers(JSON.parse(saved));
        }
    }, []);

    const filteredMembers = members.filter(m => {
        const matchesSearch = m.nama.toLowerCase().includes(searchTerm.toLowerCase());
        if (activeFilter === "semua") return matchesSearch;
        if (activeFilter === "hampir") return matchesSearch && m.status === "hampir";
        return matchesSearch && m.status === activeFilter;
    });

    const stats = {
        total: members.length,
        aktif: members.filter(m => m.status === "aktif").length,
        hampir: members.filter(m => m.status === "hampir").length,
    };

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">

            {/* Header */}
            <div className="bg-[#111] px-5 pt-12 pb-6 border-b border-[#1e1e1e] sticky top-0 z-40">
                <div className="flex items-center gap-4 mb-6">
                    <button
                        onClick={() => navigate("/trainer/dashboard")}
                        className="w-10 h-10 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl flex items-center justify-center"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                    </button>
                    <h1 className="text-white text-xl font-bold">Member Saya</h1>
                </div>

                {/* Search Bar */}
                <div className="relative mb-6">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                    </div>
                    <input
                        type="text"
                        placeholder="Cari nama member..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl py-3.5 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-[#c0392b] transition-colors"
                    />
                </div>

                {/* Tabs / Filters */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar">
                    {["semua", "aktif", "hampir", "nonaktif"].map((f) => (
                        <button
                            key={f}
                            onClick={() => setActiveFilter(f)}
                            className={`px-5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all uppercase tracking-wider ${activeFilter === f
                                    ? "bg-[#c0392b] text-white"
                                    : "bg-[#1a1a1a] text-gray-500 border border-[#2a2a2a]"
                                }`}
                        >
                            {f === "hampir" ? "Hampir Habis" : f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="px-4 mt-6">
                {/* Quick Stats Summary */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-3 text-center">
                        <p className="text-gray-600 text-[10px] uppercase font-bold tracking-widest mb-1">Total</p>
                        <p className="text-white text-lg font-black">{stats.total}</p>
                    </div>
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-3 text-center">
                        <p className="text-[#4aef88] text-[10px] uppercase font-bold tracking-widest mb-1">Aktif</p>
                        <p className="text-white text-lg font-black">{stats.aktif}</p>
                    </div>
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-3 text-center">
                        <p className="text-[#f39c12] text-[10px] uppercase font-bold tracking-widest mb-1">Hampir</p>
                        <p className="text-white text-lg font-black">{stats.hampir}</p>
                    </div>
                </div>

                <div className="space-y-3">
                    {filteredMembers.length > 0 ? (
                        filteredMembers.map((m) => (
                            <div
                                key={m.id}
                                className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4 flex items-center justify-between"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-[#c0392b] rounded-2xl flex items-center justify-center shadow-lg shadow-[#c0392b]/20">
                                        <span className="text-white text-lg font-black">{m.nama.charAt(0)}</span>
                                    </div>
                                    <div>
                                        <p className="text-white font-bold">{m.nama}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-gray-600 text-xs font-medium">{m.paket}</span>
                                            <span className="w-1 h-1 bg-[#2a2a2a] rounded-full"></span>
                                            <span className="text-gray-500 text-[10px]">{m.tgl_gabung || "Baru"}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <div className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${m.status === "aktif"
                                            ? "text-[#4aef88] bg-[#4aef88]/10 border border-[#4aef88]/20"
                                            : m.status === "hampir"
                                                ? "text-[#f39c12] bg-[#f39c12]/10 border border-[#f39c12]/20"
                                                : "text-[#c0392b] bg-[#c0392b]/10 border border-[#c0392b]/20"
                                        }`}>
                                        {m.status === "hampir" ? "Hampir Habis" : m.status}
                                    </div>
                                    <button className="text-gray-700 hover:text-white transition-colors">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="w-20 h-20 bg-[#111] rounded-full flex items-center justify-center mb-4 border border-[#1e1e1e]">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                            </div>
                            <p className="text-gray-500 font-medium">Member tidak ditemukan</p>
                            <p className="text-gray-700 text-xs mt-1">Coba gunakan kata kunci pencarian lain</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#111]/80 backdrop-blur-xl border-t border-[#1e1e1e] px-4 py-4 flex justify-around items-center z-50">
                <button onClick={() => navigate("/trainer/dashboard")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Home</span>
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
                <button className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                    </svg>
                    <span className="text-[#c0392b] text-[9px] font-black tracking-widest uppercase">Member</span>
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
