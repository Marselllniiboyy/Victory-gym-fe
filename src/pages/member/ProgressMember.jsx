import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ─── Data awal (dummy) ────────────────────────────────────────────────────────
const weeklyData = [
    { day: "Sen", menit: 0,   done: false },
    { day: "Sel", menit: 60,  done: true  },
    { day: "Rab", menit: 75,  done: true  },
    { day: "Kam", menit: 0,   done: false },
    { day: "Jum", menit: 90,  done: true  },
    { day: "Sab", menit: 45,  done: true  },
    { day: "Min", menit: 0,   done: false },
];

const monthlyData = [
    { day: "Mg 1", menit: 210, sesi: 3, done: true  },
    { day: "Mg 2", menit: 285, sesi: 4, done: true  },
    { day: "Mg 3", menit: 150, sesi: 2, done: true  },
    { day: "Mg 4", menit: 75,  sesi: 1, done: false },
];

const bodyStats = [
    { label: "Berat Badan", value: "72",   unit: "kg", change: "-1.5", naik: false, color: "#4aef88" },
    { label: "Tinggi",      value: "175",  unit: "cm", change: "—",    naik: null,  color: "#4a9eff" },
    { label: "BMI",         value: "23.5", unit: "",   change: "-0.5", naik: false, color: "#4aef88" },
    { label: "Lemak",       value: "18",   unit: "%",  change: "-0.8", naik: false, color: "#4aef88" },
];

const goals = [
    { label: "Target Berat",    current: 72,   target: 68,   unit: "kg",  pct: 60, color: "#4aef88" },
    { label: "Sesi per Bulan",  current: 12,   target: 20,   unit: "x",   pct: 60, color: "#4a9eff" },
    { label: "Kalori Terbakar", current: 3200, target: 5000, unit: "kal", pct: 64, color: "#f39c12" },
];

const KATEGORI = [
    { label: "Kekuatan", icon: "💪", color: "#c0392b" },
    { label: "Kardio",   icon: "🏃", color: "#4a9eff" },
    { label: "HIIT",     icon: "🔥", color: "#f39c12" },
    { label: "Stretching", icon: "🧘", color: "#4aef88" },
    { label: "Lainnya",  icon: "🏋️", color: "#a855f7" },
];

const INITIAL_SESSIONS = [
    { id: 1, title: "Full Body Strength", date: "Hari ini, 09:00",  menit: 90, calories: 420, tag: "Kekuatan" },
    { id: 2, title: "Cardio & Core",      date: "Sabtu, 08:30",    menit: 45, calories: 280, tag: "Kardio"   },
    { id: 3, title: "Upper Body",         date: "Jumat, 07:15",    menit: 75, calories: 360, tag: "Kekuatan" },
    { id: 4, title: "HIIT Training",      date: "Rabu, 06:45",     menit: 60, calories: 500, tag: "HIIT"     },
];

const EMPTY_FORM = { title: "", tag: "Kekuatan", menit: "", calories: "" };

const TABS = ["Mingguan", "Bulanan"];

// ─── Helper ───────────────────────────────────────────────────────────────────
const getKat = (tag) => KATEGORI.find((k) => k.label === tag) ?? KATEGORI[4];

const nowLabel = () => {
    const now = new Date();
    return `${now.toLocaleDateString("id-ID", { weekday: "long" })}, ${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
};

// ─── Komponen Modal Catat / Edit Sesi ────────────────────────────────────────
function SessionModal({ editing, onClose, onSave }) {
    const [form, setForm] = useState(
        editing
            ? { title: editing.title, tag: editing.tag,
                menit: String(editing.menit), calories: String(editing.calories) }
            : EMPTY_FORM
    );
    const [errors, setErrors] = useState({});

    const set = (k, v) => {
        setForm((p) => ({ ...p, [k]: v }));
        if (errors[k]) setErrors((p) => ({ ...p, [k]: "" }));
    };

    const validate = () => {
        const e = {};
        if (!form.title.trim()) e.title = "Nama sesi wajib diisi";
        if (!form.menit || isNaN(form.menit) || +form.menit <= 0) e.menit = "Durasi harus > 0";
        if (!form.calories || isNaN(form.calories) || +form.calories <= 0) e.calories = "Kalori harus > 0";
        return e;
    };

    const handleSave = () => {
        const e = validate();
        if (Object.keys(e).length) { setErrors(e); return; }
        onSave({
            title: form.title.trim(),
            tag: form.tag,
            menit: +form.menit,
            calories: +form.calories,
        });
    };

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/70 z-40"
                onClick={onClose}
            />
            {/* Bottom Sheet */}
            <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#111] rounded-t-3xl p-5 pb-8">
                {/* Handle */}
                <div className="w-10 h-1 bg-[#333] rounded-full mx-auto mb-5" />

                <p className="text-white text-base font-bold mb-5">
                    {editing ? "Edit Sesi Latihan" : "Catat Sesi Latihan"}
                </p>

                <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-0.5">

                    {/* Nama Sesi */}
                    <div>
                        <label className="text-gray-400 text-xs uppercase tracking-wider block mb-2">Nama Sesi</label>
                        <input
                            type="text"
                            value={form.title}
                            onChange={(e) => set("title", e.target.value)}
                            placeholder="cth. Full Body Strength"
                            className={`w-full bg-[#1c1c1c] border rounded-xl px-4 py-3 text-white text-sm outline-none placeholder-gray-600 focus:border-[#c0392b] transition-colors ${errors.title ? "border-[#c0392b]" : "border-[#2a2a2a]"}`}
                        />
                        {errors.title && <p className="text-[#c0392b] text-xs mt-1">{errors.title}</p>}
                    </div>

                    {/* Kategori */}
                    <div>
                        <label className="text-gray-400 text-xs uppercase tracking-wider block mb-2">Kategori</label>
                        <div className="flex flex-wrap gap-2">
                            {KATEGORI.map((k) => (
                                <button
                                    key={k.label}
                                    onClick={() => set("tag", k.label)}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                                        form.tag === k.label
                                            ? "border-transparent text-white"
                                            : "border-[#2a2a2a] text-gray-500"
                                    }`}
                                    style={form.tag === k.label
                                        ? { backgroundColor: k.color + "33", borderColor: k.color, color: k.color }
                                        : {}}
                                >
                                    <span>{k.icon}</span> {k.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Durasi & Kalori */}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-gray-400 text-xs uppercase tracking-wider block mb-2">Durasi (menit)</label>
                            <input
                                type="number"
                                inputMode="numeric"
                                value={form.menit}
                                onChange={(e) => set("menit", e.target.value)}
                                placeholder="60"
                                className={`w-full bg-[#1c1c1c] border rounded-xl px-4 py-3 text-white text-sm outline-none placeholder-gray-600 focus:border-[#c0392b] transition-colors ${errors.menit ? "border-[#c0392b]" : "border-[#2a2a2a]"}`}
                            />
                            {errors.menit && <p className="text-[#c0392b] text-xs mt-1">{errors.menit}</p>}
                        </div>
                        <div>
                            <label className="text-gray-400 text-xs uppercase tracking-wider block mb-2">Kalori (kal)</label>
                            <input
                                type="number"
                                inputMode="numeric"
                                value={form.calories}
                                onChange={(e) => set("calories", e.target.value)}
                                placeholder="300"
                                className={`w-full bg-[#1c1c1c] border rounded-xl px-4 py-3 text-white text-sm outline-none placeholder-gray-600 focus:border-[#c0392b] transition-colors ${errors.calories ? "border-[#c0392b]" : "border-[#2a2a2a]"}`}
                            />
                            {errors.calories && <p className="text-[#c0392b] text-xs mt-1">{errors.calories}</p>}
                        </div>
                    </div>

                    {/* Tombol */}
                    <div className="grid grid-cols-2 gap-3 pt-1">
                        <button
                            onClick={onClose}
                            className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-2xl py-3.5 text-gray-400 text-sm font-semibold"
                        >
                            Batal
                        </button>
                        <button
                            onClick={handleSave}
                            className="bg-[#c0392b] hover:bg-[#a93226] rounded-2xl py-3.5 text-white text-sm font-bold transition-colors"
                        >
                            {editing ? "Simpan" : "Catat"}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}

// ─── Komponen Konfirmasi ──────────────────────────────────────────────────────
function ConfirmDialog({ title, message, confirmLabel, confirmColor = "#c0392b", onConfirm, onCancel }) {
    return (
        <>
            <div className="fixed inset-0 bg-black/70 z-40" onClick={onCancel} />
            <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 bg-[#1a1a1a] border border-[#2a2a2a] rounded-3xl p-6">
                <p className="text-white text-base font-bold mb-2 text-center">{title}</p>
                <p className="text-gray-500 text-sm text-center mb-6 leading-relaxed">{message}</p>
                <div className="grid grid-cols-2 gap-3">
                    <button
                        onClick={onCancel}
                        className="bg-[#111] border border-[#2a2a2a] rounded-2xl py-3 text-gray-400 text-sm font-semibold"
                    >
                        Batal
                    </button>
                    <button
                        onClick={onConfirm}
                        className="rounded-2xl py-3 text-white text-sm font-bold"
                        style={{ backgroundColor: confirmColor }}
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </>
    );
}

// ─── Halaman Utama ────────────────────────────────────────────────────────────
export default function ProgressMember() {
    const navigate = useNavigate();
    const [tab, setTab] = useState(0);

    // Sesi
    const [sessions, setSessions] = useState(INITIAL_SESSIONS);
    const [showModal, setShowModal]       = useState(false);
    const [editingSession, setEditing]    = useState(null); // null = tambah baru
    const [confirmDelete, setConfirmDel]  = useState(null); // session yg akan dihapus
    const [confirmEdit, setConfirmEdit]   = useState(null); // {session, formData}

    // Chart
    const isMonthly = tab === 1;
    const chartData = isMonthly ? monthlyData : weeklyData;
    const maxMenit  = Math.max(...chartData.map((d) => d.menit), 1);

    const totalSesi   = isMonthly
        ? monthlyData.reduce((a, d) => a + (d.sesi ?? 0), 0)
        : weeklyData.filter((d) => d.done).length;
    const totalMenit  = chartData.reduce((a, d) => a + d.menit, 0);
    const totalKalori = sessions.reduce((a, s) => a + s.calories, 0);
    const streakLabel = isMonthly
        ? `${totalSesi} sesi dalam bulan ini`
        : `${totalSesi} dari 7 hari`;

    // ── CRUD handlers ──
    const handleAdd = () => {
        setEditing(null);
        setShowModal(true);
    };

    const handleEditRequest = (s) => {
        // Minta konfirmasi sebelum buka form edit
        setConfirmEdit(s);
    };

    const handleDeleteRequest = (s) => {
        setConfirmDel(s);
    };

    const handleSaveSession = (formData) => {
        if (editingSession) {
            // UPDATE
            setSessions((prev) =>
                prev.map((s) => s.id === editingSession.id
                    ? { ...s, ...formData }
                    : s
                )
            );
        } else {
            // CREATE
            const newSession = {
                id: Date.now(),
                date: nowLabel(),
                ...formData,
            };
            setSessions((prev) => [newSession, ...prev]);
        }
        setShowModal(false);
        setEditing(null);
    };

    const handleConfirmEdit = () => {
        setEditing(confirmEdit);
        setConfirmEdit(null);
        setShowModal(true);
    };

    const handleConfirmDelete = () => {
        setSessions((prev) => prev.filter((s) => s.id !== confirmDelete.id));
        setConfirmDel(null);
    };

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
                <p className="text-white text-base font-bold">Progress Latihan</p>
                <div className="w-5" />
            </div>

            <div className="px-4 mt-4 space-y-4">

                {/* ── Ringkasan ── */}
                <div className="grid grid-cols-3 gap-2">
                    {[
                        { label: isMonthly ? "Total Sesi" : "Sesi", value: totalSesi,   suffix: "x",    color: "#c0392b" },
                        { label: "Menit",                            value: totalMenit,  suffix: " min", color: "#4a9eff" },
                        { label: "Kalori",                           value: totalKalori, suffix: " kal", color: "#f39c12" },
                    ].map((s, i) => (
                        <div key={i} className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-3 text-center">
                            <p className="text-xl font-bold" style={{ color: s.color }}>
                                {s.value}<span className="text-xs font-normal">{s.suffix}</span>
                            </p>
                            <p className="text-gray-600 text-xs uppercase tracking-wider mt-1">{s.label}</p>
                        </div>
                    ))}
                </div>

                {/* ── Aktivitas Bar Chart ── */}
                <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-white text-sm font-bold">Aktivitas</p>
                        <div className="flex bg-[#1a1a1a] rounded-xl p-0.5 gap-0.5">
                            {TABS.map((t, i) => (
                                <button
                                    key={i}
                                    onClick={() => setTab(i)}
                                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                                        tab === i ? "bg-[#c0392b] text-white" : "text-gray-500"
                                    }`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-end justify-between gap-1 h-28">
                        {chartData.map((d, i) => {
                            const heightPct = d.menit > 0 ? Math.max((d.menit / maxMenit) * 100, 15) : 0;
                            const isActive  = i === chartData.length - 1;
                            return (
                                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                                    <div className="w-full flex flex-col items-center justify-end" style={{ height: "88px" }}>
                                        {d.menit > 0 && (
                                            <p className="text-gray-600 text-[9px] mb-1">{d.menit}m</p>
                                        )}
                                        <div
                                            className="w-full rounded-t-lg transition-all duration-500"
                                            style={{
                                                height: d.menit > 0 ? `${heightPct}%` : "4px",
                                                backgroundColor: d.menit > 0 ? (isActive ? "#c0392b" : "#c0392b77") : "#222",
                                                minHeight: "4px",
                                            }}
                                        />
                                    </div>
                                    <p className={`text-[10px] font-medium ${isActive ? "text-white" : "text-gray-600"}`}>
                                        {d.day}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-3 pt-3 border-t border-[#1a1a1a] flex items-center gap-2">
                        <span className="text-base">{isMonthly ? "📅" : "🔥"}</span>
                        <p className="text-gray-400 text-xs">
                            {isMonthly ? "Total bulan ini: " : "Streak minggu ini: "}
                            <span className="text-white font-bold">{streakLabel}</span>
                        </p>
                    </div>
                </div>

                {/* ── Statistik Tubuh ── */}
                <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-[#1a1a1a] flex items-center justify-between">
                        <p className="text-gray-500 text-xs uppercase tracking-widest">Statistik Tubuh</p>
                        <p className="text-gray-600 text-xs">Update: Apr 2026</p>
                    </div>
                    <div className="grid grid-cols-2">
                        {bodyStats.map((s, i) => (
                            <div
                                key={i}
                                className={`p-4 ${i % 2 === 0 ? "border-r border-[#1a1a1a]" : ""} ${i < 2 ? "border-b border-[#1a1a1a]" : ""}`}
                            >
                                <p className="text-gray-500 text-xs mb-1">{s.label}</p>
                                <p className="text-white text-2xl font-bold leading-none">
                                    {s.value}<span className="text-sm font-normal text-gray-500 ml-1">{s.unit}</span>
                                </p>
                                {s.change !== "—" ? (
                                    <p className="text-xs mt-1 font-medium" style={{ color: s.color }}>
                                        {s.naik ? "▲" : "▼"} {s.change} bulan ini
                                    </p>
                                ) : (
                                    <p className="text-gray-600 text-xs mt-1">tetap</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Target & Goal ── */}
                <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-[#1a1a1a]">
                        <p className="text-gray-500 text-xs uppercase tracking-widest">Target Saya</p>
                    </div>
                    <div className="px-4 py-3 space-y-4">
                        {goals.map((g, i) => (
                            <div key={i}>
                                <div className="flex justify-between items-baseline mb-1.5">
                                    <p className="text-white text-sm font-medium">{g.label}</p>
                                    <p className="text-gray-500 text-xs">
                                        <span className="text-white font-semibold">{g.current}</span>
                                        {" / "}{g.target} {g.unit}
                                    </p>
                                </div>
                                <div className="h-1.5 bg-[#1e1e1e] rounded-full overflow-hidden">
                                    <div
                                        className="h-full rounded-full"
                                        style={{ width: `${g.pct}%`, backgroundColor: g.color }}
                                    />
                                </div>
                                <p className="text-right text-[10px] mt-1" style={{ color: g.color }}>
                                    {g.pct}% tercapai
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Sesi Latihan (CRUD) ── */}
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-gray-500 text-xs uppercase tracking-widest">Sesi Latihan</p>
                        <p className="text-gray-600 text-xs">{sessions.length} sesi tercatat</p>
                    </div>

                    {sessions.length === 0 && (
                        <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl px-4 py-8 text-center">
                            <p className="text-4xl mb-2">🏋️</p>
                            <p className="text-gray-500 text-sm">Belum ada sesi tercatat</p>
                            <p className="text-gray-600 text-xs mt-1">Ketuk tombol di bawah untuk mulai mencatat</p>
                        </div>
                    )}

                    <div className="space-y-2">
                        {sessions.map((s) => {
                            const kat = getKat(s.tag);
                            return (
                                <div
                                    key={s.id}
                                    className="bg-[#111] border border-[#1e1e1e] rounded-2xl px-4 py-3 flex items-center gap-3"
                                >
                                    {/* Icon */}
                                    <div className="w-10 h-10 bg-[#1a1a1a] rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                                        {kat.icon}
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <p className="text-white text-sm font-semibold truncate">{s.title}</p>
                                            <span
                                                className="text-[9px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                                                style={{ backgroundColor: kat.color + "22", color: kat.color }}
                                            >
                                                {s.tag}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 text-xs">{s.date}</p>
                                        <p className="text-gray-500 text-xs mt-0.5">
                                            {s.menit} min · <span className="text-[#f39c12]">{s.calories} kal</span>
                                        </p>
                                    </div>

                                    {/* Aksi Edit & Hapus */}
                                    <div className="flex flex-col gap-2 flex-shrink-0">
                                        <button
                                            onClick={() => handleEditRequest(s)}
                                            className="w-7 h-7 bg-[#1a1a1a] rounded-lg flex items-center justify-center hover:bg-[#252525] transition-colors"
                                        >
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                                                stroke="#4a9eff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                            </svg>
                                        </button>
                                        <button
                                            onClick={() => handleDeleteRequest(s)}
                                            className="w-7 h-7 bg-[#1a1a1a] rounded-lg flex items-center justify-center hover:bg-[#252525] transition-colors"
                                        >
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                                                stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="3 6 5 6 21 6" />
                                                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                                <path d="M10 11v6M14 11v6" />
                                                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* ── Tombol Tambah Sesi ── */}
                <button
                    onClick={handleAdd}
                    className="w-full bg-[#c0392b] hover:bg-[#a93226] rounded-2xl py-4 flex items-center justify-center gap-2 transition-colors"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="16" />
                        <line x1="8" y1="12" x2="16" y2="12" />
                    </svg>
                    <span className="text-white text-sm font-bold">Catat Sesi Latihan</span>
                </button>

            </div>

            {/* ── Bottom Navigation ── */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#111] border-t border-[#1e1e1e] px-5 py-3 flex justify-around items-center">
                <button onClick={() => navigate("/member/dashboard")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                        stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    </svg>
                    <span className="text-gray-600 text-xs">Home</span>
                </button>
                <button onClick={() => navigate("/member/kartu")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                        stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                    </svg>
                    <span className="text-gray-600 text-xs">Kartu</span>
                </button>
                <button className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                        stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                    <span className="text-[#c0392b] text-xs font-semibold">Progress</span>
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

            {/* ── Modal Catat / Edit ── */}
            {showModal && (
                <SessionModal
                    editing={editingSession}
                    onClose={() => { setShowModal(false); setEditing(null); }}
                    onSave={handleSaveSession}
                />
            )}

            {/* ── Konfirmasi Edit ── */}
            {confirmEdit && (
                <ConfirmDialog
                    title="Edit Sesi?"
                    message={`Kamu yakin ingin mengedit sesi "${confirmEdit.title}"?`}
                    confirmLabel="Ya, Edit"
                    confirmColor="#4a9eff"
                    onConfirm={handleConfirmEdit}
                    onCancel={() => setConfirmEdit(null)}
                />
            )}

            {/* ── Konfirmasi Hapus ── */}
            {confirmDelete && (
                <ConfirmDialog
                    title="Hapus Sesi?"
                    message={`Sesi "${confirmDelete.title}" akan dihapus permanen. Tindakan ini tidak bisa dibatalkan.`}
                    confirmLabel="Hapus"
                    confirmColor="#c0392b"
                    onConfirm={handleConfirmDelete}
                    onCancel={() => setConfirmDel(null)}
                />
            )}

        </div>
    );
}
