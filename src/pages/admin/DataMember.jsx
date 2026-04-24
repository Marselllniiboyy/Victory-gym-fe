import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";

const dummyMembers = [
    { id: 1, nama: "Made Marsel", noMember: "VG-2026-0051", paket: "Bulanan", sisaHari: 30, status: "aktif" },
    { id: 2, nama: "Putu Aldi", noMember: "VG-2026-0050", paket: "Tahunan", sisaHari: 3, status: "hampir" },
    { id: 3, nama: "Ketut Rina", noMember: "VG-2026-0049", paket: "6 Bulanan", sisaHari: 0, status: "expired" },
    { id: 4, nama: "Wayan Budi", noMember: "VG-2026-0048", paket: "Harian", sisaHari: 1, status: "aktif" },
    { id: 5, nama: "Nyoman Sari", noMember: "VG-2026-0047", paket: "Bulanan", sisaHari: 15, status: "aktif" },
];

const avatarColors = ["#c0392b", "#185FA5", "#3B6D11", "#854F0B", "#533AB7"];

const filterOptions = ["Semua", "Aktif", "Expired", "Bulanan"];

export default function DataMember() {
    const navigate = useNavigate();
    const [activeFilter, setActiveFilter] = useState("Semua");
    const [search, setSearch] = useState("");
    const [showSearch, setShowSearch] = useState(false);

    // Load data dengan Lazy Initializer agar stabil
    const [members, setMembers] = useState(() => {
        const saved = localStorage.getItem("victory_gym_members");
        if (saved) return JSON.parse(saved);
        return dummyMembers;
    });

    // Pastikan dummy data tersimpan jika localStorage kosong
    useEffect(() => {
        const saved = localStorage.getItem("victory_gym_members");
        if (!saved) {
            localStorage.setItem("victory_gym_members", JSON.stringify(dummyMembers));
        }
    }, []);

    const filtered = useMemo(() => {
        return members.filter((m) => {
            const matchSearch = (m.nama || "").toLowerCase().includes(search.toLowerCase()) ||
                (m.noMember || "").toLowerCase().includes(search.toLowerCase());
            if (activeFilter === "Semua") return matchSearch;
            if (activeFilter === "Aktif") return m.status === "aktif" && matchSearch;
            if (activeFilter === "Expired") return m.status === "expired" && matchSearch;
            if (activeFilter === "Bulanan") return m.paket === "Bulanan" && matchSearch;
            return matchSearch;
        });
    }, [members, search, activeFilter]);

    const totalAktif = members.filter(m => m.status === "aktif" || m.status === "hampir").length;
    const akanExpired = members.filter(m => m.status === "hampir").length;

    const getStatusBadge = (member) => {
        if (member.status === "expired") return { label: "EXPIRED", style: "bg-[#c0392b]/10 border border-[#c0392b]/30 text-[#c0392b]" };
        if (member.status === "hampir") return { label: `${member.sisaHari} HARI LAGI`, style: "bg-[#f39c12]/10 border border-[#f39c12]/30 text-[#f39c12]" };
        return { label: "AKTIF", style: "bg-[#4aef88]/10 border border-[#4aef88]/30 text-[#4aef88]" };
    };

    const getSisaHariColor = (member) => {
        if (member.status === "expired") return "text-[#c0392b]";
        if (member.status === "hampir") return "text-[#f39c12]";
        return "text-white";
    };

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">

            {/* Header */}
            <div className="bg-[#111] px-5 pt-12 pb-4">
                {showSearch ? (
                    <div className="flex items-center gap-3">
                        <div className="flex-1 bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-2.5 flex items-center gap-2 focus-within:border-[#c0392b] transition-colors">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input
                                autoFocus
                                type="text"
                                placeholder="Cari nama atau nomor member..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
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
                            <p className="text-white text-lg font-bold">Data Member</p>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setShowSearch(true)}
                                className="w-9 h-9 bg-[#1e1e1e] border border-[#2a2a2a] rounded-xl flex items-center justify-center"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                                </svg>
                            </button>
                            <button
                                onClick={() => navigate("/admin/member/tambah")}
                                className="w-9 h-9 bg-[#c0392b] rounded-xl flex items-center justify-center"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                                </svg>
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <div className="px-4 mt-4 space-y-3">

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4">
                        <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Total Member</p>
                        <p className="text-white text-3xl font-bold leading-none">{members.length}</p>
                        <p className="text-[#4aef88] text-xs mt-2">+3 bulan ini</p>
                    </div>
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4">
                        <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Member Aktif</p>
                        <p className="text-white text-3xl font-bold leading-none">{totalAktif}</p>
                        <p className="text-[#f39c12] text-xs mt-2">{akanExpired} akan expired</p>
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-2 overflow-x-auto pb-1">
                    {filterOptions.map((f) => (
                        <button
                            key={f}
                            onClick={() => setActiveFilter(f)}
                            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${activeFilter === f
                                ? "bg-[#c0392b] text-white"
                                : "bg-[#1e1e1e] border border-[#2a2a2a] text-gray-500"
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Member List */}
                {filtered.length === 0 ? (
                    <div className="text-center py-10">
                        <p className="text-gray-600 text-sm">Tidak ada member ditemukan</p>
                    </div>
                ) : (
                    filtered.map((member, i) => {
                        const badge = getStatusBadge(member);
                        return (
                            <div key={member.id} className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4">

                                {/* Member Header */}
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                            style={{ background: avatarColors[i % avatarColors.length] }}
                                        >
                                            <span className="text-white text-sm font-bold">{member.nama.charAt(0)}</span>
                                        </div>
                                        <div>
                                            <p className="text-white text-sm font-bold">{member.nama}</p>
                                            <p className="text-gray-600 text-xs mt-0.5">{member.noMember}</p>
                                        </div>
                                    </div>
                                    <div className={`rounded-lg px-2.5 py-1 text-xs font-bold ${badge.style}`}>
                                        {badge.label}
                                    </div>
                                </div>

                                {/* Member Info */}
                                <div className="grid grid-cols-2 gap-2 mb-3">
                                    <div className="bg-[#1a1a1a] rounded-xl p-2.5">
                                        <p className="text-gray-600 text-xs mb-1">Paket</p>
                                        <p className="text-white text-xs font-semibold">{member.paket}</p>
                                    </div>
                                    <div className="bg-[#1a1a1a] rounded-xl p-2.5">
                                        <p className="text-gray-600 text-xs mb-1">Sisa Hari</p>
                                        <p className={`text-xs font-semibold ${getSisaHariColor(member)}`}>
                                            {member.sisaHari} hari
                                        </p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <button className="flex-1 bg-[#1e1e1e] border border-[#2a2a2a] rounded-xl py-2 flex items-center justify-center gap-1.5">
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                                        </svg>
                                        <span className="text-gray-400 text-xs font-medium">Detail</span>
                                    </button>

                                    {member.status === "expired" ? (
                                        <button className="flex-1 bg-[#c0392b] rounded-xl py-2 flex items-center justify-center gap-1.5">
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="23 4 23 10 17 10" />
                                                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                                            </svg>
                                            <span className="text-white text-xs font-semibold">Perpanjang</span>
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => navigate(`/admin/member/edit/${member.id}`)}
                                            className="flex-1 bg-[#1e1e1e] border border-[#2a2a2a] rounded-xl py-2 flex items-center justify-center gap-1.5"
                                        >
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#4a9eff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                            </svg>
                                            <span className="text-[#4a9eff] text-xs font-medium">Edit</span>
                                        </button>
                                    )}

                                    <button className="bg-[#1e1e1e] border border-[#2a2a2a] rounded-xl px-3 py-2 flex items-center justify-center">
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="3 6 5 6 21 6" />
                                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                        </svg>
                                    </button>
                                </div>

                            </div>
                        );
                    })
                )}

            </div>

            {/* Bottom Nav Admin */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#111]/80 backdrop-blur-xl border-t border-[#1e1e1e] px-4 py-4 flex justify-around items-center z-50">
                <button onClick={() => navigate("/admin/dashboard")} className="flex flex-col items-center gap-1.5 min-w-[50px]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Dashboard</span>
                </button>
                <button className="flex flex-col items-center gap-1.5 min-w-[50px]">
                    <div className="scale-110 mb-0.5">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                    </div>
                    <span className="text-[#c0392b] text-[9px] font-black tracking-widest uppercase">Member</span>
                    <div className="w-1 h-1 bg-[#c0392b] rounded-full mt-[-2px]" />
                </button>
                <button onClick={() => navigate("/admin/transaksi")} className="flex flex-col items-center gap-1.5 min-w-[50px]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="3" width="6" height="4" rx="1" /><rect x="9" y="3" width="13" height="4" rx="1" /><rect x="2" y="10" width="6" height="4" rx="1" /><rect x="9" y="10" width="13" height="4" rx="1" /><rect x="2" y="17" width="6" height="4" rx="1" /><rect x="9" y="17" width="13" height="4" rx="1" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Transaksi</span>
                </button>
                <button onClick={() => navigate("/admin/scan")} className="flex flex-col items-center gap-1.5 min-w-[50px]">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" /><line x1="8" y1="12" x2="16" y2="12" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Scan</span>
                </button>
                <button onClick={() => navigate("/admin/profil")} className="flex flex-col items-center gap-1.5 min-w-[50px]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Profil</span>
                </button>
            </div>

        </div>
    );
}