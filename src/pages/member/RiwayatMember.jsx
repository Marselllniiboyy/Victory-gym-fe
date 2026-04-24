import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ─── Data dummy riwayat kunjungan ─────────────────────────────────────────────
const ALL_VISITS = [
    // Minggu ini
    { id: 1,  date: "2026-04-20", label: "Hari ini",      masuk: "09:32", keluar: "11:10", durasi: "98 menit",  status: "selesai" },
    { id: 2,  date: "2026-04-19", label: "Kemarin",        masuk: "07:15", keluar: "08:50", durasi: "95 menit",  status: "selesai" },
    { id: 3,  date: "2026-04-18", label: "18 Apr 2026",    masuk: "08:45", keluar: "10:20", durasi: "95 menit",  status: "selesai" },
    { id: 4,  date: "2026-04-16", label: "16 Apr 2026",    masuk: "06:50", keluar: "08:30", durasi: "100 menit", status: "selesai" },
    // Minggu lalu
    { id: 5,  date: "2026-04-13", label: "13 Apr 2026",    masuk: "09:00", keluar: "10:45", durasi: "105 menit", status: "selesai" },
    { id: 6,  date: "2026-04-12", label: "12 Apr 2026",    masuk: "07:30", keluar: "09:00", durasi: "90 menit",  status: "selesai" },
    { id: 7,  date: "2026-04-11", label: "11 Apr 2026",    masuk: "06:00", keluar: "07:30", durasi: "90 menit",  status: "selesai" },
    { id: 8,  date: "2026-04-09", label: "9 Apr 2026",     masuk: "08:00", keluar: "09:45", durasi: "105 menit", status: "selesai" },
    // Awal bulan
    { id: 9,  date: "2026-04-06", label: "6 Apr 2026",     masuk: "09:15", keluar: "10:50", durasi: "95 menit",  status: "selesai" },
    { id: 10, date: "2026-04-05", label: "5 Apr 2026",     masuk: "07:00", keluar: "08:20", durasi: "80 menit",  status: "selesai" },
    { id: 11, date: "2026-04-03", label: "3 Apr 2026",     masuk: "06:45", keluar: "08:30", durasi: "105 menit", status: "selesai" },
    { id: 12, date: "2026-04-01", label: "1 Apr 2026",     masuk: "09:00", keluar: "10:40", durasi: "100 menit", status: "selesai" },
    // Bulan lalu
    { id: 13, date: "2026-03-29", label: "29 Mar 2026",    masuk: "08:30", keluar: "10:00", durasi: "90 menit",  status: "selesai" },
    { id: 14, date: "2026-03-27", label: "27 Mar 2026",    masuk: "07:45", keluar: "09:15", durasi: "90 menit",  status: "selesai" },
    { id: 15, date: "2026-03-25", label: "25 Mar 2026",    masuk: "06:30", keluar: "08:10", durasi: "100 menit", status: "selesai" },
];

const TABS = [
    { key: "semua",   label: "Semua" },
    { key: "bulan",   label: "Bulan Ini" },
    { key: "minggu",  label: "Minggu Ini" },
];

const TODAY = "2026-04-20";
const THIS_WEEK_DATES = new Set(["2026-04-14","2026-04-15","2026-04-16","2026-04-17","2026-04-18","2026-04-19","2026-04-20"]);
const THIS_MONTH = "2026-04";

// Kelompokkan kunjungan berdasarkan minggu / bagian bulan
const getGroupLabel = (dateStr) => {
    if (dateStr === TODAY) return "Hari Ini";
    if (THIS_WEEK_DATES.has(dateStr)) return "Minggu Ini";
    const d = new Date(dateStr);
    const week = Math.ceil(d.getDate() / 7);
    if (dateStr.startsWith(THIS_MONTH)) return `Minggu ke-${week} April 2026`;
    return new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(d);
};

const groupVisits = (visits) => {
    const groups = [];
    const seen = {};
    for (const v of visits) {
        const g = getGroupLabel(v.date);
        if (!seen[g]) { seen[g] = true; groups.push({ group: g, items: [] }); }
        groups[groups.length - 1].items.push(v);
    }
    return groups;
};

// ─── Komponen kecil ───────────────────────────────────────────────────────────
function StatCard({ value, label, color }) {
    return (
        <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-3 text-center">
            <p className="text-xl font-bold" style={{ color }}>
                {value}
            </p>
            <p className="text-gray-600 text-xs uppercase tracking-wider mt-1">{label}</p>
        </div>
    );
}

function VisitCard({ visit }) {
    return (
        <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl px-4 py-3 flex items-center gap-3">
            {/* Ikon tanggal */}
            <div className="w-11 h-11 bg-[#1a1a1a] rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                <p className="text-[#c0392b] text-xs font-bold leading-none">
                    {new Date(visit.date).toLocaleDateString("id-ID", { month: "short" }).toUpperCase()}
                </p>
                <p className="text-white text-lg font-bold leading-none">
                    {new Date(visit.date).getDate()}
                </p>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold">{visit.label}</p>
                <div className="flex items-center gap-2 mt-0.5">
                    <div className="flex items-center gap-1">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#4aef88" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="5 12 12 5 19 12" />
                        </svg>
                        <span className="text-[#4aef88] text-xs">{visit.masuk}</span>
                    </div>
                    <span className="text-gray-700 text-xs">→</span>
                    <div className="flex items-center gap-1">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="19 12 12 19 5 12" />
                        </svg>
                        <span className="text-[#c0392b] text-xs">{visit.keluar}</span>
                    </div>
                </div>
            </div>

            {/* Durasi & Badge */}
            <div className="text-right flex-shrink-0">
                <p className="text-white text-xs font-semibold">{visit.durasi}</p>
                <span className="inline-block mt-1 bg-[#4aef88]/10 text-[#4aef88] text-[9px] font-bold px-2 py-0.5 rounded-full">
                    ✓ Selesai
                </span>
            </div>
        </div>
    );
}

// ─── Halaman Utama ────────────────────────────────────────────────────────────
export default function RiwayatMember() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("semua");

    const filtered = ALL_VISITS.filter((v) => {
        if (activeTab === "minggu") return THIS_WEEK_DATES.has(v.date);
        if (activeTab === "bulan")  return v.date.startsWith(THIS_MONTH);
        return true;
    });

    const grouped = groupVisits(filtered);

    const totalSemua    = ALL_VISITS.length;
    const totalBulanIni = ALL_VISITS.filter((v) => v.date.startsWith(THIS_MONTH)).length;
    const totalMingguIni = ALL_VISITS.filter((v) => THIS_WEEK_DATES.has(v.date)).length;

    // Hitung total durasi menit bulan ini
    const totalMenitBulan = ALL_VISITS
        .filter((v) => v.date.startsWith(THIS_MONTH))
        .reduce((a, v) => a + parseInt(v.durasi), 0);

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">

            {/* ── Header ── */}
            <div className="bg-[#111] px-5 pt-12 pb-4 flex items-center justify-between border-b border-[#1a1a1a]">
                <button onClick={() => navigate("/member/dashboard")}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                        stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
                <p className="text-white text-base font-bold">Riwayat Kunjungan</p>
                <div className="w-5" />
            </div>

            <div className="px-4 mt-4 space-y-4">

                {/* ── Summary Stats ── */}
                <div className="grid grid-cols-3 gap-2">
                    <StatCard value={totalSemua}    label="Total"     color="#4a9eff" />
                    <StatCard value={totalBulanIni} label="Bulan Ini" color="#c0392b" />
                    <StatCard value={totalMingguIni} label="Minggu Ini" color="#4aef88" />
                </div>

                {/* ── Highlight Card ── */}
                <div className="bg-gradient-to-br from-[#c0392b] to-[#7b241c] rounded-2xl p-4 relative overflow-hidden">
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/5 rounded-full" />
                    <div className="absolute -bottom-6 right-12 w-16 h-16 bg-white/5 rounded-full" />
                    <p className="text-white/60 text-xs uppercase tracking-widest mb-1 relative z-10">
                        Total Latihan Bulan Ini
                    </p>
                    <p className="text-white text-3xl font-bold leading-none relative z-10">
                        {totalMenitBulan}
                        <span className="text-sm font-normal ml-1">menit</span>
                    </p>
                    <p className="text-white/60 text-xs mt-2 relative z-10">
                        Rata-rata{" "}
                        <span className="text-white font-semibold">
                            {Math.round(totalMenitBulan / totalBulanIni)} menit
                        </span>{" "}
                        per kunjungan
                    </p>
                </div>

                {/* ── Filter Tab ── */}
                <div className="flex bg-[#111] border border-[#1e1e1e] rounded-2xl p-1 gap-1">
                    {TABS.map((t) => (
                        <button
                            key={t.key}
                            onClick={() => setActiveTab(t.key)}
                            className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${
                                activeTab === t.key
                                    ? "bg-[#c0392b] text-white"
                                    : "text-gray-500"
                            }`}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>

                {/* ── Daftar Kunjungan Dikelompokkan ── */}
                {filtered.length === 0 ? (
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl px-4 py-10 text-center">
                        <p className="text-3xl mb-2">📭</p>
                        <p className="text-gray-500 text-sm">Belum ada kunjungan</p>
                        <p className="text-gray-600 text-xs mt-1">
                            {activeTab === "minggu" ? "Minggu ini kamu belum berkunjung" : "Bulan ini belum ada kunjungan"}
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {grouped.map(({ group, items }) => (
                            <div key={group}>
                                {/* Label grup */}
                                <div className="flex items-center gap-3 mb-2">
                                    <p className="text-gray-500 text-xs uppercase tracking-widest whitespace-nowrap">
                                        {group}
                                    </p>
                                    <div className="flex-1 h-px bg-[#1e1e1e]" />
                                    <span className="text-gray-600 text-xs">{items.length}x</span>
                                </div>

                                {/* Kartu kunjungan */}
                                <div className="space-y-2">
                                    {items.map((v) => (
                                        <VisitCard key={v.id} visit={v} />
                                    ))}
                                </div>
                            </div>
                        ))}

                        {/* Footer info */}
                        <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl px-4 py-3 flex items-center gap-3">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                                stroke="#4a9eff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                className="flex-shrink-0">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                            <p className="text-gray-600 text-xs leading-relaxed">
                                Menampilkan <span className="text-white">{filtered.length}</span> dari{" "}
                                <span className="text-white">{totalSemua}</span> total kunjungan
                            </p>
                        </div>
                    </div>
                )}

            </div>

            {/* ── Bottom Navigation ── */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#111] border-t border-[#1e1e1e] px-5 py-3 flex justify-around items-center">
                <button onClick={() => navigate("/member/dashboard")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#c0392b" stroke="#c0392b" strokeWidth="0">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    </svg>
                    <span className="text-[#c0392b] text-xs font-semibold">Home</span>
                </button>
                <button onClick={() => navigate("/member/kartu")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                        stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                    </svg>
                    <span className="text-gray-600 text-xs">Kartu</span>
                </button>
                <button onClick={() => navigate("/member/progress")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                        stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                    <span className="text-gray-600 text-xs">Progress</span>
                </button>
                <button onClick={() => navigate("/member/profil")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                        stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="text-gray-600 text-xs">Profil</span>
                </button>
            </div>

        </div>
    );
}
