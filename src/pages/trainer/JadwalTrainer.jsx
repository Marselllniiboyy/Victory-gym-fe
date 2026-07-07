import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const initialJadwal = [
    { id: 1, member: "Made Marsel", waktu: "09:00", durasi: "60 menit", status: "selesai", tanggal: "2026-04-29" },
    { id: 2, member: "Putu Aldi", waktu: "11:00", durasi: "60 menit", status: "berlangsung", tanggal: "2026-04-29" },
    { id: 3, member: "Nyoman Sari", waktu: "14:00", durasi: "90 menit", status: "menunggu", tanggal: "2026-04-29" },
    { id: 4, member: "Ketut Bagus", waktu: "16:00", durasi: "60 menit", status: "menunggu", tanggal: "2026-04-29" },
    { id: 5, member: "Wayan Kadek", waktu: "08:00", durasi: "60 menit", status: "selesai", tanggal: "2026-04-28" },
];

const statusStyle = {
    selesai: { label: "Selesai", style: "bg-[#4aef88]/10 border border-[#4aef88]/30 text-[#4aef88]" },
    berlangsung: { label: "Berlangsung", style: "bg-[#f39c12]/10 border border-[#f39c12]/30 text-[#f39c12]" },
    menunggu: { label: "Menunggu", style: "bg-[#555]/10 border border-[#555]/30 text-[#888]" },
};

export default function JadwalTrainer() {
    const navigate = useNavigate();
    const [selectedDate, setSelectedDate] = useState("2026-04-29");
    const [jadwal, setJadwal] = useState(initialJadwal);

    const dates = [
        { day: "Sen", date: "27", full: "2026-04-27" },
        { day: "Sel", date: "28", full: "2026-04-28" },
        { day: "Rab", date: "29", full: "2026-04-29" },
        { day: "Kam", date: "30", full: "2026-04-30" },
        { day: "Jum", date: "01", full: "2026-05-01" },
        { day: "Sab", date: "02", full: "2026-05-02" },
    ];

    const filteredJadwal = jadwal.filter(j => j.tanggal === selectedDate);

    const handleStatusChange = (id) => {
        setJadwal(prev => prev.map(j => {
            if (j.id === id) {
                if (j.status === "menunggu") return { ...j, status: "berlangsung" };
                if (j.status === "berlangsung") return { ...j, status: "selesai" };
            }
            return j;
        }));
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
                    <h1 className="text-white text-xl font-bold">Jadwal Latihan</h1>
                </div>

                {/* Date Picker */}
                <div className="flex justify-between gap-2 overflow-x-auto no-scrollbar">
                    {dates.map((d) => (
                        <button
                            key={d.full}
                            onClick={() => setSelectedDate(d.full)}
                            className={`flex-1 min-w-[55px] py-3 rounded-2xl flex flex-col items-center gap-1 transition-all ${selectedDate === d.full
                                    ? "bg-[#c0392b] border border-[#e74c3c]/30 shadow-lg shadow-[#c0392b]/20"
                                    : "bg-[#1a1a1a] border border-[#2a2a2a]"
                                }`}
                        >
                            <span className={`text-[10px] uppercase font-bold tracking-widest ${selectedDate === d.full ? "text-white/70" : "text-gray-500"}`}>
                                {d.day}
                            </span>
                            <span className={`text-lg font-black ${selectedDate === d.full ? "text-white" : "text-gray-400"}`}>
                                {d.date}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="px-4 mt-6">
                <div className="flex justify-between items-center mb-4">
                    <p className="text-gray-500 text-xs uppercase tracking-widest">
                        {filteredJadwal.length} Sesi Terjadwal
                    </p>
                </div>

                {filteredJadwal.length > 0 ? (
                    <div className="space-y-3">
                        {filteredJadwal.map((sesi) => (
                            <div
                                key={sesi.id}
                                className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4 flex flex-col gap-4"
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-[#1e1e1e] rounded-2xl flex items-center justify-center border border-[#2a2a2a]">
                                            <span className="text-white font-bold">{sesi.member.charAt(0)}</span>
                                        </div>
                                        <div>
                                            <p className="text-white font-bold">{sesi.member}</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                                                </svg>
                                                <p className="text-gray-500 text-xs">{sesi.waktu} · {sesi.durasi}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={`rounded-lg px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${statusStyle[sesi.status].style}`}>
                                        {statusStyle[sesi.status].label}
                                    </div>
                                </div>

                                {sesi.status !== "selesai" && (
                                    <button
                                        onClick={() => handleStatusChange(sesi.id)}
                                        className={`w-full py-3 rounded-xl text-xs font-bold transition-colors ${sesi.status === "berlangsung"
                                                ? "bg-[#4aef88] text-black hover:bg-[#4aef88]/90"
                                                : "bg-[#1a1a1a] text-white border border-[#2a2a2a] hover:bg-[#252525]"
                                            }`}
                                    >
                                        {sesi.status === "berlangsung" ? "Selesaikan Sesi" : "Mulai Sesi"}
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="w-20 h-20 bg-[#111] rounded-full flex items-center justify-center mb-4">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="4" width="18" height="18" rx="2" />
                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                        </div>
                        <p className="text-gray-500 font-medium">Tidak ada jadwal untuk hari ini</p>
                        <p className="text-gray-700 text-xs mt-1">Nikmati waktu istirahatmu! ☕</p>
                    </div>
                )}
            </div>

            {/* Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#111]/80 backdrop-blur-xl border-t border-[#1e1e1e] px-4 py-4 flex justify-around items-center z-50">
                <button onClick={() => navigate("/trainer/dashboard")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Home</span>
                </button>
                <button className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <span className="text-[#c0392b] text-[9px] font-black tracking-widest uppercase">Jadwal</span>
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
