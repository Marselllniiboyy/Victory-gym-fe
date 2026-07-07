import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

// ─── Constants ──────────────────────────────────────────────────────────────
const KATEGORI = [
    { label: "Kekuatan", icon: "💪", color: "#c0392b" },
    { label: "Kardio",   icon: "🏃", color: "#4a9eff" },
    { label: "HIIT",     icon: "🔥", color: "#f39c12" },
    { label: "Stretching", icon: "🧘", color: "#4aef88" },
    { label: "Lainnya",  icon: "🏋️", color: "#a855f7" },
];

const TABS = ["Mingguan", "Bulanan"];

// ─── Components ─────────────────────────────────────────────────────────────

function SessionModal({ editing, onClose, onSave }) {
    const [form, setForm] = useState(
        editing
            ? { judul: editing.judul, kategori: editing.kategori,
                durasi: String(editing.durasi), kalori: String(editing.kalori || "") }
            : { judul: "", kategori: "Kekuatan", durasi: "", kalori: "" }
    );
    const [errors, setErrors] = useState({});
    const [isSaving, setIsSaving] = useState(false);

    const set = (k, v) => {
        setForm((p) => ({ ...p, [k]: v }));
        if (errors[k]) setErrors((p) => ({ ...p, [k]: "" }));
    };

    const validate = () => {
        const e = {};
        if (!form.judul.trim()) e.judul = "Nama sesi wajib diisi";
        if (!form.durasi || isNaN(form.durasi) || +form.durasi <= 0) e.durasi = "Durasi harus > 0";
        return e;
    };

    const handleSave = async () => {
        const e = validate();
        if (Object.keys(e).length) { setErrors(e); return; }
        
        setIsSaving(true);
        try {
            const data = {
                ...form,
                durasi: parseInt(form.durasi),
                kalori: form.kalori ? parseInt(form.kalori) : null,
                tanggal: new Date().toISOString().split('T')[0]
            };
            await onSave(data);
            onClose();
        } catch (err) {
            console.error(err);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/70 z-40" onClick={onClose} />
            <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#111] rounded-t-3xl p-5 pb-8 animate-slide-up">
                <div className="w-10 h-1 bg-[#333] rounded-full mx-auto mb-5" />
                <p className="text-white text-base font-bold mb-5">
                    {editing ? "Edit Sesi Latihan" : "Catat Sesi Latihan"}
                </p>
                <div className="space-y-4 max-h-[65vh] overflow-y-auto">
                    <div>
                        <label className="text-gray-400 text-xs uppercase block mb-2 font-medium">Nama Sesi</label>
                        <input
                            type="text"
                            value={form.judul}
                            onChange={(e) => set("judul", e.target.value)}
                            placeholder="cth. Chest Day"
                            className={`w-full bg-[#1c1c1c] border rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#c0392b] ${errors.judul ? "border-[#c0392b]" : "border-[#2a2a2a]"}`}
                        />
                        {errors.judul && <p className="text-[#c0392b] text-xs mt-1">{errors.judul}</p>}
                    </div>
                    <div>
                        <label className="text-gray-400 text-xs uppercase block mb-2 font-medium">Kategori</label>
                        <div className="flex flex-wrap gap-2">
                            {KATEGORI.map((k) => (
                                <button
                                    key={k.label}
                                    onClick={() => set("kategori", k.label)}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                                        form.kategori === k.label ? "text-white" : "border-[#2a2a2a] text-gray-500"
                                    }`}
                                    style={form.kategori === k.label ? { backgroundColor: k.color + "33", borderColor: k.color, color: k.color } : {}}
                                >
                                    <span>{k.icon}</span> {k.label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-gray-400 text-xs uppercase block mb-2 font-medium">Durasi (menit)</label>
                            <input
                                type="number"
                                value={form.durasi}
                                onChange={(e) => set("durasi", e.target.value)}
                                className={`w-full bg-[#1c1c1c] border rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#c0392b] ${errors.durasi ? "border-[#c0392b]" : "border-[#2a2a2a]"}`}
                            />
                        </div>
                        <div>
                            <label className="text-gray-400 text-xs uppercase block mb-2 font-medium">Kalori (est.)</label>
                            <input
                                type="number"
                                value={form.kalori}
                                onChange={(e) => set("kalori", e.target.value)}
                                className="w-full bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#c0392b]"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-2">
                        <button onClick={onClose} className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-2xl py-3.5 text-gray-400 text-sm font-semibold">Batal</button>
                        <button onClick={handleSave} disabled={isSaving} className="bg-[#c0392b] rounded-2xl py-3.5 text-white text-sm font-bold">{isSaving ? "Menyimpan..." : "Simpan"}</button>
                    </div>
                </div>
            </div>
        </>
    );
}

function StatsModal({ onClose, onSave }) {
    const [form, setForm] = useState({ berat_badan: "", tinggi_badan: "", lemak_tubuh: "" });
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        if (!form.berat_badan) return alert("Minimal isi berat badan");
        setIsSaving(true);
        try {
            await onSave({
                ...form,
                tanggal: new Date().toISOString().split('T')[0]
            });
            onClose();
        } catch (err) {
            console.error(err);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/70 z-40" onClick={onClose} />
            <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#111] rounded-t-3xl p-5 pb-8 animate-slide-up">
                <div className="w-10 h-1 bg-[#333] rounded-full mx-auto mb-5" />
                <p className="text-white text-base font-bold mb-5">Update Statistik Tubuh</p>
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-gray-400 text-xs uppercase block mb-2">Berat (kg)</label>
                            <input type="number" step="0.1" value={form.berat_badan} onChange={(e) => setForm({...form, berat_badan: e.target.value})} className="w-full bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white outline-none focus:border-[#c0392b]" />
                        </div>
                        <div>
                            <label className="text-gray-400 text-xs uppercase block mb-2">Tinggi (cm)</label>
                            <input type="number" value={form.tinggi_badan} onChange={(e) => setForm({...form, tinggi_badan: e.target.value})} className="w-full bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white outline-none focus:border-[#c0392b]" />
                        </div>
                    </div>
                    <div>
                        <label className="text-gray-400 text-xs uppercase block mb-2">Lemak (%)</label>
                        <input type="number" step="0.1" value={form.lemak_tubuh} onChange={(e) => setForm({...form, lemak_tubuh: e.target.value})} className="w-full bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white outline-none focus:border-[#c0392b]" />
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-2">
                        <button onClick={onClose} className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-2xl py-3.5 text-gray-400 text-sm font-semibold">Batal</button>
                        <button onClick={handleSave} disabled={isSaving} className="bg-[#c0392b] rounded-2xl py-3.5 text-white text-sm font-bold">{isSaving ? "Menyimpan..." : "Simpan"}</button>
                    </div>
                </div>
            </div>
        </>
    );
}

function ConfirmDialog({ title, message, onConfirm, onCancel, confirmLabel = "Hapus", confirmColor = "#c0392b" }) {
    return (
        <>
            <div className="fixed inset-0 bg-black/80 z-[60] backdrop-blur-sm" onClick={onCancel} />
            <div className="fixed inset-x-6 top-1/2 -translate-y-1/2 z-[70] bg-[#1a1a1a] border border-[#2a2a2a] rounded-3xl p-6 shadow-2xl animate-scale-up">
                <div className="w-12 h-12 bg-[#c0392b]/10 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                </div>
                <p className="text-white text-base font-bold mb-2 text-center">{title}</p>
                <p className="text-gray-500 text-sm text-center mb-6 leading-relaxed">{message}</p>
                <div className="grid grid-cols-2 gap-3">
                    <button onClick={onCancel} className="bg-[#111] border border-[#2a2a2a] rounded-2xl py-3 text-gray-400 text-sm font-semibold hover:bg-[#1a1a1a] transition-colors">Batal</button>
                    <button onClick={onConfirm} className="rounded-2xl py-3 text-white text-sm font-bold transition-transform active:scale-95" style={{ backgroundColor: confirmColor }}>{confirmLabel}</button>
                </div>
            </div>
        </>
    );
}

// ─── Main Page ─────────────────────────────────────────────────────────────

export default function ProgressMember() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState(0);
    const [sessions, setSessions] = useState([]);
    const [logs, setLogs] = useState([]);
    
    const [showSessionModal, setShowSessionModal] = useState(false);
    const [showStatsModal, setShowStatsModal] = useState(false);
    const [editingSession, setEditing] = useState(null);
    const [sessionToDelete, setSessionToDelete] = useState(null);

    const fetchData = async () => {
        try {
            const [sRes, lRes] = await Promise.all([
                api.get("/member/workout-sessions"),
                api.get("/member/progress")
            ]);
            setSessions(sRes.data);
            setLogs(lRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleSaveSession = async (data) => {
        await api.post("/member/workout-sessions", data);
        fetchData();
    };

    const handleDeleteSession = async () => {
        if (!sessionToDelete) return;
        try {
            await api.delete(`/member/workout-sessions/${sessionToDelete.id}`);
            setSessionToDelete(null);
            fetchData();
        } catch (err) {
            console.error(err);
            alert("Gagal menghapus sesi");
        }
    };

    const handleSaveStats = async (data) => {
        await api.post("/member/progress", data);
        fetchData();
    };

    if (loading) return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-[#c0392b] border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    const latest = logs[0] || { berat_badan: "-", tinggi_badan: "-", lemak_tubuh: "-" };
    const getKat = (tag) => KATEGORI.find(k => k.label === tag) || KATEGORI[4];

    // Stats calculations
    const totalSesi = sessions.length;
    const totalMenit = sessions.reduce((a, b) => a + b.durasi, 0);
    const totalKalori = sessions.reduce((a, b) => a + (b.kalori || 0), 0);

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">
            
            {/* Header */}
            <div className="bg-[#111] px-5 pt-12 pb-4 flex items-center justify-between border-b border-[#1a1a1a]">
                <button onClick={() => navigate("/member/dashboard")}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
                </button>
                <p className="text-white text-base font-bold">Progress Latihan</p>
                <div className="w-5" />
            </div>

            <div className="px-4 mt-4 space-y-4">
                
                {/* Summary Cards */}
                <div className="grid grid-cols-3 gap-2">
                    {[
                        { label: "Sesi", value: totalSesi, color: "#c0392b" },
                        { label: "Menit", value: totalMenit, color: "#4a9eff" },
                        { label: "Kalori", value: totalKalori, color: "#f39c12" },
                    ].map((s, i) => (
                        <div key={i} className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-3 text-center">
                            <p className="text-xl font-bold" style={{ color: s.color }}>{s.value}</p>
                            <p className="text-gray-600 text-[10px] uppercase tracking-wider mt-1">{s.label}</p>
                        </div>
                    ))}
                </div>

                {/* Body Stats Section */}
                <div className="bg-[#111] border border-[#1e1e1e] rounded-3xl overflow-hidden">
                    <div className="px-5 py-4 border-b border-[#1a1a1a] flex justify-between items-center">
                        <p className="text-white text-sm font-bold">Statistik Tubuh</p>
                        <button onClick={() => setShowStatsModal(true)} className="text-[#c0392b] text-xs font-bold bg-[#c0392b]/10 px-3 py-1.5 rounded-full">Update</button>
                    </div>
                    <div className="grid grid-cols-2 p-2">
                        {[
                            { label: "Berat Badan", value: latest.berat_badan, unit: "kg", icon: "⚖️" },
                            { label: "Tinggi Badan", value: latest.tinggi_badan, unit: "cm", icon: "📏" },
                            { label: "Lemak Tubuh", value: latest.lemak_tubuh, unit: "%", icon: "🔥" },
                            { label: "BMI", value: (latest.berat_badan && latest.tinggi_badan) ? (latest.berat_badan / ((latest.tinggi_badan/100)**2)).toFixed(1) : "-", unit: "", icon: "📊" },
                        ].map((s, i) => (
                            <div key={i} className="p-4 bg-[#111]">
                                <p className="text-gray-500 text-xs mb-1">{s.label}</p>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-white text-2xl font-black">{s.value}</span>
                                    <span className="text-gray-600 text-xs font-medium">{s.unit}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Session List Section */}
                <div>
                    <div className="flex items-center justify-between mb-4 px-1">
                        <p className="text-white text-sm font-bold">Riwayat Latihan</p>
                        <p className="text-gray-600 text-xs font-medium">{sessions.length} Sesi</p>
                    </div>

                    <div className="space-y-3">
                        {sessions.map((s) => {
                            const kat = getKat(s.kategori);
                            return (
                                <div key={s.id} className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4 flex items-center gap-4 group">
                                    <div className="w-12 h-12 bg-[#1a1a1a] rounded-2xl flex items-center justify-center text-xl shadow-inner">{kat.icon}</div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <p className="text-white text-sm font-bold truncate">{s.judul}</p>
                                            <span className="text-[9px] font-black px-2 py-0.5 rounded-full" style={{ backgroundColor: kat.color + "22", color: kat.color }}>{s.kategori.toUpperCase()}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-[10px] text-gray-500 font-medium">
                                            <span>{new Date(s.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</span>
                                            <span>•</span>
                                            <span>{s.durasi} Min</span>
                                            {s.kalori && (
                                                <>
                                                    <span>•</span>
                                                    <span className="text-[#f39c12]">{s.kalori} Kal</span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                    <button onClick={() => setSessionToDelete(s)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-red-500/10 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>
                                    </button>
                                </div>
                            );
                        })}

                        {sessions.length === 0 && (
                            <div className="bg-[#111] border border-[#1e1e1e] border-dashed rounded-3xl p-10 text-center">
                                <p className="text-4xl mb-3 opacity-50">🏋️‍♂️</p>
                                <p className="text-gray-400 text-sm font-medium">Belum ada sesi latihan</p>
                                <p className="text-gray-600 text-xs mt-1">Mulai catat progres latihanmu hari ini!</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Add Session Button */}
                <button
                    onClick={() => setShowSessionModal(true)}
                    className="w-full bg-[#c0392b] hover:bg-[#a93226] text-white rounded-2xl py-4 flex items-center justify-center gap-2 font-bold transition-all active:scale-[0.98] shadow-lg shadow-[#c0392b]/20"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                    <span>Catat Sesi Latihan</span>
                </button>

            </div>

            {/* Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#111]/80 backdrop-blur-xl border-t border-[#1e1e1e] px-5 py-3 flex justify-around items-center z-30">
                <button onClick={() => navigate("/member/dashboard")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
                    <span className="text-gray-600 text-[10px] font-bold">HOME</span>
                </button>
                <button onClick={() => navigate("/member/kartu")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
                    <span className="text-gray-600 text-[10px] font-bold">KARTU</span>
                </button>
                <button className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                    <span className="text-[#c0392b] text-[10px] font-black tracking-wider">PROGRESS</span>
                </button>
                <button onClick={() => navigate("/member/profil")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <span className="text-gray-600 text-[10px] font-bold">PROFIL</span>
                </button>
            </div>

            {/* Modals */}
            {showSessionModal && <SessionModal onClose={() => setShowSessionModal(false)} onSave={handleSaveSession} />}
            {showStatsModal && <StatsModal onClose={() => setShowStatsModal(false)} onSave={handleSaveStats} />}
            
            {sessionToDelete && (
                <ConfirmDialog 
                    title="Hapus Sesi Latihan?"
                    message={`Apakah Anda yakin ingin menghapus sesi "${sessionToDelete.judul}"? Data ini akan hilang permanen.`}
                    onConfirm={handleDeleteSession}
                    onCancel={() => setSessionToDelete(null)}
                />
            )}

        </div>
    );
}
