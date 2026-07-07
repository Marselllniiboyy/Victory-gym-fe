import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

const paketOptions = [
    { label: "Harian", hari: 1 },
    { label: "Bulanan", hari: 30 },
    { label: "3 Bulanan", hari: 90 },
    { label: "6 Bulanan", hari: 180 },
    { label: "Tahunan", hari: 365 },
];

const generateNoMember = () => {
    const year = new Date().getFullYear();
    const num = Math.floor(1000 + Math.random() * 9000);
    return `VG-${year}-${num}`;
};

const getTodayDate = () => {
    return new Date().toISOString().split("T")[0];
};

const getEndDate = (startDate, hari) => {
    const date = new Date(startDate);
    date.setDate(date.getDate() + hari);
    return date.toISOString().split("T")[0];
};

export default function TambahMember() {
    const navigate = useNavigate();
    const [showSuccess, setShowSuccess] = useState(false);
    const [errors, setErrors] = useState({});

    const [form, setForm] = useState({
        nama: "",
        noHp: "",
        email: "",
        alamat: "",
        jenisKelamin: "",
        tanggalLahir: "",
        paket: "",
        tanggalMulai: getTodayDate(),
        noMember: generateNoMember(),
        metodePembayaran: "",
        catatan: "",
    });

    const selectedPaket = paketOptions.find((p) => p.label === form.paket);
    const tanggalSelesai = selectedPaket
        ? getEndDate(form.tanggalMulai, selectedPaket.hari)
        : "";

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    };

    const validate = () => {
        const newErrors = {};
        if (!form.nama.trim()) newErrors.nama = "Nama wajib diisi";
        if (!form.noHp.trim()) newErrors.noHp = "No. HP wajib diisi";
        else if (!/^[0-9]{10,13}$/.test(form.noHp.replace(/\s/g, "")))
            newErrors.noHp = "Format No. HP tidak valid";
        if (!form.jenisKelamin) newErrors.jenisKelamin = "Pilih jenis kelamin";
        if (!form.paket) newErrors.paket = "Pilih paket membership";
        if (!form.tanggalMulai) newErrors.tanggalMulai = "Tanggal mulai wajib diisi";
        if (!form.metodePembayaran) newErrors.metodePembayaran = "Pilih metode pembayaran";
        return newErrors;
    };

    const handleSubmit = async () => {
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }

        try {
            const payload = {
                nama: form.nama,
                no_member: form.noMember,
                paket: form.paket,
                no_hp: form.noHp,
                email: form.email,
                jenis_kelamin: form.jenisKelamin,
                tanggal_lahir: form.tanggalLahir,
                alamat: form.alamat,
                tanggal_mulai: form.tanggalMulai,
                tanggal_selesai: tanggalSelesai,
                metode_pembayaran: form.metodePembayaran,
                catatan: form.catatan,
                status: "aktif",
            };

            await api.post("/members", payload);
            setShowSuccess(true);
        } catch (err) {
            console.error("Gagal menambah member:", err);
            alert("Gagal menambah member. Silakan coba lagi.");
        }
    };

    const handleConfirmSuccess = () => {
        setShowSuccess(false);
        navigate("/admin/member");
    };

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-10">

            {/* Header */}
            <div className="bg-[#111] px-5 pt-12 pb-4 flex items-center gap-4 border-b border-[#1e1e1e]">
                <button
                    onClick={() => navigate("/admin/member")}
                    className="w-9 h-9 bg-[#1e1e1e] border border-[#2a2a2a] rounded-xl flex items-center justify-center flex-shrink-0"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
                <div>
                    <p className="text-gray-500 text-xs uppercase tracking-widest mb-0.5">Admin Panel</p>
                    <p className="text-white text-lg font-bold">Tambah Member</p>
                </div>
            </div>

            <div className="px-4 mt-5 space-y-5">

                {/* No Member (auto-generate) */}
                <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Nomor Member</p>
                        <p className="text-white text-lg font-bold tracking-wider">{form.noMember}</p>
                        <p className="text-gray-600 text-xs mt-0.5">Generate otomatis</p>
                    </div>
                    <button
                        onClick={() => handleChange("noMember", generateNoMember())}
                        className="w-9 h-9 bg-[#1e1e1e] border border-[#2a2a2a] rounded-xl flex items-center justify-center"
                        title="Generate ulang"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="23 4 23 10 17 10" />
                            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                        </svg>
                    </button>
                </div>

                {/* Section: Data Diri */}
                <SectionTitle label="Data Diri" />

                <div className="space-y-3">
                    <InputField
                        label="Nama Lengkap"
                        placeholder="Masukkan nama lengkap"
                        value={form.nama}
                        onChange={(v) => handleChange("nama", v)}
                        error={errors.nama}
                        required
                    />
                    <InputField
                        label="No. HP / WhatsApp"
                        placeholder="08xxxxxxxxxx"
                        value={form.noHp}
                        onChange={(v) => handleChange("noHp", v)}
                        error={errors.noHp}
                        type="tel"
                        required
                    />
                    <InputField
                        label="Email"
                        placeholder="email@example.com (opsional)"
                        value={form.email}
                        onChange={(v) => handleChange("email", v)}
                        type="email"
                    />

                    {/* Jenis Kelamin */}
                    <div>
                        <label className="text-gray-400 text-xs uppercase tracking-wider mb-2 block">
                            Jenis Kelamin <span className="text-[#c0392b]">*</span>
                        </label>
                        <div className="flex gap-3">
                            {["Laki-laki", "Perempuan"].map((jk) => (
                                <button
                                    key={jk}
                                    onClick={() => handleChange("jenisKelamin", jk)}
                                    className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${form.jenisKelamin === jk
                                        ? "bg-[#c0392b] border-[#c0392b] text-white"
                                        : "bg-[#1a1a1a] border-[#2a2a2a] text-gray-500"
                                        }`}
                                >
                                    {jk}
                                </button>
                            ))}
                        </div>
                        {errors.jenisKelamin && <p className="text-[#c0392b] text-xs mt-1.5">{errors.jenisKelamin}</p>}
                    </div>

                    <InputField
                        label="Tanggal Lahir"
                        value={form.tanggalLahir}
                        onChange={(v) => handleChange("tanggalLahir", v)}
                        type="date"
                        placeholder=""
                    />
                    <TextareaField
                        label="Alamat"
                        placeholder="Alamat lengkap (opsional)"
                        value={form.alamat}
                        onChange={(v) => handleChange("alamat", v)}
                    />
                </div>

                {/* Section: Paket Membership */}
                <SectionTitle label="Paket Membership" />

                <div className="space-y-3">
                    <div>
                        <label className="text-gray-400 text-xs uppercase tracking-wider mb-2 block">
                            Pilih Paket <span className="text-[#c0392b]">*</span>
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {paketOptions.map((p) => (
                                <button
                                    key={p.label}
                                    onClick={() => handleChange("paket", p.label)}
                                    className={`py-3 rounded-xl border transition-all text-left px-3 ${form.paket === p.label
                                        ? "bg-[#c0392b]/10 border-[#c0392b] text-white"
                                        : "bg-[#1a1a1a] border-[#2a2a2a] text-gray-500"
                                        }`}
                                >
                                    <p className={`text-sm font-bold ${form.paket === p.label ? "text-white" : "text-gray-400"}`}>
                                        {p.label}
                                    </p>
                                    <p className={`text-xs mt-0.5 ${form.paket === p.label ? "text-[#c0392b]" : "text-gray-600"}`}>
                                        {p.hari} hari
                                    </p>
                                </button>
                            ))}
                        </div>
                        {errors.paket && <p className="text-[#c0392b] text-xs mt-1.5">{errors.paket}</p>}
                    </div>

                    <InputField
                        label="Tanggal Mulai"
                        value={form.tanggalMulai}
                        onChange={(v) => handleChange("tanggalMulai", v)}
                        type="date"
                        error={errors.tanggalMulai}
                        required
                    />

                    {/* Tanggal selesai kalkulasi otomatis */}
                    {tanggalSelesai && (
                        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-xs uppercase tracking-wider mb-0.5">Tanggal Selesai</p>
                                <p className="text-white text-sm font-semibold">
                                    {new Date(tanggalSelesai).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                                </p>
                            </div>
                            <div className="w-8 h-8 bg-[#4aef88]/10 border border-[#4aef88]/20 rounded-lg flex items-center justify-center">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4aef88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                                </svg>
                            </div>
                        </div>
                    )}
                </div>

                {/* Section: Metode Pembayaran */}
                <SectionTitle label="Metode Pembayaran" />

                <div>
                    <div className="grid grid-cols-3 gap-2">
                        {[
                            {
                                id: "Tunai",
                                icon: (
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="6" width="20" height="12" rx="2" />
                                        <circle cx="12" cy="12" r="2" />
                                        <path d="M6 12h.01M18 12h.01" />
                                    </svg>
                                ),
                                color: "#4aef88",
                            },
                            {
                                id: "QRIS",
                                icon: (
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="3" width="7" height="7" rx="1" />
                                        <rect x="14" y="3" width="7" height="7" rx="1" />
                                        <rect x="3" y="14" width="7" height="7" rx="1" />
                                        <path d="M14 14h3v3h-3zM17 17h3v3h-3zM14 20h3" />
                                    </svg>
                                ),
                                color: "#a78bfa",
                            },
                            {
                                id: "Transfer",
                                icon: (
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="17 1 21 5 17 9" />
                                        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                                        <polyline points="7 23 3 19 7 15" />
                                        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                                    </svg>
                                ),
                                color: "#38bdf8",
                            },
                        ].map((m) => {
                            const isSelected = form.metodePembayaran === m.id;
                            return (
                                <button
                                    key={m.id}
                                    onClick={() => handleChange("metodePembayaran", m.id)}
                                    className={`flex flex-col items-center justify-center gap-2 py-4 rounded-2xl border transition-all ${isSelected
                                        ? "border-2 bg-[#1a1a1a]"
                                        : "bg-[#1a1a1a] border-[#2a2a2a]"
                                        }`}
                                    style={isSelected ? { borderColor: m.color } : {}}
                                >
                                    <span style={{ color: isSelected ? m.color : "#555" }}>
                                        {m.icon}
                                    </span>
                                    <span
                                        className="text-xs font-bold"
                                        style={{ color: isSelected ? m.color : "#555" }}
                                    >
                                        {m.id}
                                    </span>
                                    {isSelected && (
                                        <span
                                            className="w-1.5 h-1.5 rounded-full"
                                            style={{ background: m.color }}
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                    {errors.metodePembayaran && (
                        <p className="text-[#c0392b] text-xs mt-1.5">{errors.metodePembayaran}</p>
                    )}
                </div>

                {/* Section: Catatan */}
                <SectionTitle label="Catatan Tambahan" />
                <TextareaField
                    label=""
                    placeholder="Catatan khusus untuk member ini... (opsional)"
                    value={form.catatan}
                    onChange={(v) => handleChange("catatan", v)}
                    rows={3}
                />

                {/* Error summary */}
                {Object.keys(errors).length > 0 && (
                    <div className="bg-[#c0392b]/10 border border-[#c0392b]/30 rounded-xl px-4 py-3 flex gap-3 items-start">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
                            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                        <p className="text-[#c0392b] text-sm">Harap lengkapi semua field yang wajib diisi.</p>
                    </div>
                )}

                {/* Submit Button */}
                <button
                    onClick={handleSubmit}
                    className="w-full bg-[#c0392b] text-white font-bold py-4 rounded-2xl text-sm tracking-wide flex items-center justify-center gap-2 active:scale-95 transition-transform"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    Simpan Member
                </button>

                <div className="h-4" />
            </div>

            {/* Success Modal */}
            {showSuccess && (
                <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm">
                    <div className="bg-[#111] rounded-t-3xl w-full max-w-md px-6 pt-8 pb-10 border-t border-[#2a2a2a] animate-slide-up">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-[#4aef88]/10 border border-[#4aef88]/30 rounded-full flex items-center justify-center mb-4">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4aef88" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                                </svg>
                            </div>
                            <p className="text-white text-lg font-bold mb-1">Member Berhasil Ditambahkan!</p>
                            <p className="text-gray-500 text-sm mb-1">{form.nama}</p>
                            <p className="text-[#c0392b] text-xs font-semibold tracking-widest mb-6">{form.noMember}</p>

                            <div className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-4 mb-6 text-left space-y-2">
                                <InfoRow label="Paket" value={form.paket} />
                                <InfoRow label="Mulai" value={new Date(form.tanggalMulai).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })} />
                                {tanggalSelesai && (
                                    <InfoRow label="Selesai" value={new Date(tanggalSelesai).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })} />
                                )}
                                <InfoRow label="Pembayaran" value={form.metodePembayaran} />
                            </div>

                            <button
                                onClick={handleConfirmSuccess}
                                className="w-full bg-[#c0392b] text-white font-bold py-3.5 rounded-2xl text-sm"
                            >
                                Kembali ke Data Member
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

/* ── Komponen Helper ── */

function SectionTitle({ label }) {
    return (
        <div className="flex items-center gap-3">
            <div className="w-1 h-4 bg-[#c0392b] rounded-full" />
            <p className="text-gray-400 text-xs uppercase tracking-widest font-semibold">{label}</p>
            <div className="flex-1 h-px bg-[#1e1e1e]" />
        </div>
    );
}

function InputField({ label, placeholder, value, onChange, type = "text", error, required }) {
    return (
        <div>
            {label && (
                <label className="text-gray-400 text-xs uppercase tracking-wider mb-2 block">
                    {label} {required && <span className="text-[#c0392b]">*</span>}
                </label>
            )}
            <div className={`bg-[#1a1a1a] border rounded-xl px-4 py-3 flex items-center gap-3 transition-colors focus-within:border-[#c0392b] ${error ? "border-[#c0392b]/60" : "border-[#2a2a2a]"}`}>
                <input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="bg-transparent text-white text-sm flex-1 outline-none placeholder-gray-600"
                    style={type === "date" ? { colorScheme: "dark" } : {}}
                />
            </div>
            {error && <p className="text-[#c0392b] text-xs mt-1.5">{error}</p>}
        </div>
    );
}

function TextareaField({ label, placeholder, value, onChange, rows = 3 }) {
    return (
        <div>
            {label && (
                <label className="text-gray-400 text-xs uppercase tracking-wider mb-2 block">{label}</label>
            )}
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 focus-within:border-[#c0392b] transition-colors">
                <textarea
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    rows={rows}
                    className="bg-transparent text-white text-sm w-full outline-none placeholder-gray-600 resize-none"
                />
            </div>
        </div>
    );
}

function InfoRow({ label, value }) {
    return (
        <div className="flex justify-between items-center">
            <span className="text-gray-500 text-xs">{label}</span>
            <span className="text-white text-xs font-semibold">{value || "-"}</span>
        </div>
    );
}
