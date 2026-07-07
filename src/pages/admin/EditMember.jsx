import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";

const paketOptions = [
    { label: "Harian", hari: 1 },
    { label: "Bulanan", hari: 30 },
    { label: "3 Bulanan", hari: 90 },
    { label: "6 Bulanan", hari: 180 },
    { label: "Tahunan", hari: 365 },
];

const getEndDate = (startDate, hari) => {
    const date = new Date(startDate);
    date.setDate(date.getDate() + hari);
    return date.toISOString().split("T")[0];
};

const getTodayDate = () => new Date().toISOString().split("T")[0];

export default function EditMember() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [errors, setErrors] = useState({});
    const [showSuccess, setShowSuccess] = useState(false);
    const [notFound, setNotFound] = useState(false);
    const [loading, setLoading] = useState(true);

    const [form, setForm] = useState({
        nama: "",
        noHp: "",
        email: "",
        alamat: "",
        jenisKelamin: "",
        tanggalLahir: "",
        paket: "",
        tanggalMulai: "",
        noMember: "",
        metodePembayaran: "",
        status: "aktif",
        catatan: "",
    });

    useEffect(() => {
        const fetchMember = async () => {
            setLoading(true);
            try {
                const response = await api.get(`/members/${id}`);
                const data = response.data;
                setForm({
                    nama: data.nama || "",
                    noHp: data.no_hp || "",
                    email: data.email || "",
                    alamat: data.alamat || "",
                    jenisKelamin: data.jenis_kelamin || "",
                    tanggalLahir: data.tanggal_lahir || "",
                    paket: data.paket || "",
                    tanggalMulai: data.tanggal_mulai || "",
                    noMember: data.no_member || "",
                    metodePembayaran: data.metode_pembayaran || "",
                    status: data.status || "aktif",
                    catatan: data.catatan || "",
                });
            } catch (err) {
                console.error("Gagal mengambil data member:", err);
                setNotFound(true);
            } finally {
                setLoading(false);
            }
        };

        fetchMember();
    }, [id]);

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
                status: form.status,
            };

            await api.put(`/members/${id}`, payload);
            setShowSuccess(true);
        } catch (err) {
            console.error("Gagal memperbarui member:", err);
            alert("Gagal memperbarui data member.");
        }
    };

    if (notFound) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-4 px-6">
                <p className="text-white text-lg font-bold">Member tidak ditemukan</p>
                <button
                    onClick={() => navigate("/admin/member")}
                    className="bg-[#c0392b] text-white px-6 py-3 rounded-2xl font-semibold"
                >
                    Kembali ke Data Member
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-10">

            {/* Header */}
            <div className="bg-[#111] px-5 pt-12 pb-4 flex items-center gap-4 border-b border-[#1e1e1e]">
                <button
                    onClick={() => navigate("/admin/member")}
                    className="w-9 h-9 bg-[#1e1e1e] border border-[#2a2a2a] rounded-xl flex items-center justify-center"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
                <div>
                    <p className="text-gray-500 text-xs uppercase tracking-widest mb-0.5">Admin Panel</p>
                    <p className="text-white text-lg font-bold">Edit Member</p>
                </div>
            </div>

            <div className="px-4 mt-5 space-y-5">

                {/* No Member */}
                <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4">
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Nomor Member</p>
                    <p className="text-white text-lg font-bold tracking-wider">{form.noMember}</p>
                    <p className="text-gray-600 text-xs mt-0.5">Tidak dapat diubah</p>
                </div>

                {/* Status */}
                <div>
                    <SectionTitle label="Status Keanggotaan" />
                    <div className="flex gap-3 mt-3">
                        {["aktif", "hampir", "expired"].map((s) => (
                            <button
                                key={s}
                                onClick={() => handleChange("status", s)}
                                className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all capitalize ${form.status === s
                                        ? s === "aktif"
                                            ? "bg-[#4aef88]/10 border-[#4aef88] text-[#4aef88]"
                                            : s === "hampir"
                                                ? "bg-[#f39c12]/10 border-[#f39c12] text-[#f39c12]"
                                                : "bg-[#c0392b]/10 border-[#c0392b] text-[#c0392b]"
                                        : "bg-[#1a1a1a] border-[#2a2a2a] text-gray-500"
                                    }`}
                            >
                                {s === "hampir" ? "Hampir" : s.charAt(0).toUpperCase() + s.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Data Diri */}
                <SectionTitle label="Data Diri" />
                <div className="space-y-3">
                    <InputField label="Nama Lengkap" placeholder="Masukkan nama lengkap" value={form.nama}
                        onChange={(v) => handleChange("nama", v)} error={errors.nama} required />
                    <InputField label="No. HP / WhatsApp" placeholder="08xxxxxxxxxx" value={form.noHp}
                        onChange={(v) => handleChange("noHp", v)} error={errors.noHp} type="tel" required />
                    <InputField label="Email" placeholder="email@example.com (opsional)" value={form.email}
                        onChange={(v) => handleChange("email", v)} type="email" />
                    <div>
                        <label className="text-gray-400 text-xs uppercase tracking-wider mb-2 block">
                            Jenis Kelamin
                        </label>
                        <div className="flex gap-3">
                            {["Laki-laki", "Perempuan"].map((jk) => (
                                <button key={jk} onClick={() => handleChange("jenisKelamin", jk)}
                                    className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${form.jenisKelamin === jk
                                            ? "bg-[#c0392b] border-[#c0392b] text-white"
                                            : "bg-[#1a1a1a] border-[#2a2a2a] text-gray-500"
                                        }`}
                                >
                                    {jk}
                                </button>
                            ))}
                        </div>
                    </div>
                    <TextareaField label="Alamat" placeholder="Alamat lengkap (opsional)"
                        value={form.alamat} onChange={(v) => handleChange("alamat", v)} />
                </div>

                {/* Paket */}
                <SectionTitle label="Paket Membership" />
                <div className="space-y-3">
                    <div>
                        <label className="text-gray-400 text-xs uppercase tracking-wider mb-2 block">
                            Pilih Paket <span className="text-[#c0392b]">*</span>
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {paketOptions.map((p) => (
                                <button key={p.label} onClick={() => handleChange("paket", p.label)}
                                    className={`py-3 rounded-xl border transition-all text-left px-3 ${form.paket === p.label
                                            ? "bg-[#c0392b]/10 border-[#c0392b]"
                                            : "bg-[#1a1a1a] border-[#2a2a2a]"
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

                    <InputField label="Tanggal Mulai" value={form.tanggalMulai}
                        onChange={(v) => handleChange("tanggalMulai", v)}
                        type="date" error={errors.tanggalMulai} required />

                    {tanggalSelesai && (
                        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 flex justify-between items-center">
                            <div>
                                <p className="text-gray-500 text-xs uppercase tracking-wider mb-0.5">Tanggal Selesai</p>
                                <p className="text-white text-sm font-semibold">
                                    {new Date(tanggalSelesai).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                                </p>
                            </div>
                            <div className="w-8 h-8 bg-[#4aef88]/10 border border-[#4aef88]/20 rounded-lg flex items-center justify-center">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4aef88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" />
                                    <line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                                </svg>
                            </div>
                        </div>
                    )}
                </div>

                {/* Metode Pembayaran */}
                <SectionTitle label="Metode Pembayaran" />
                <div>
                    <div className="grid grid-cols-3 gap-2">
                        {[
                            { id: "Tunai", color: "#4aef88" },
                            { id: "QRIS", color: "#a78bfa" },
                            { id: "Transfer", color: "#38bdf8" },
                        ].map((m) => {
                            const isSelected = form.metodePembayaran === m.id;
                            return (
                                <button key={m.id} onClick={() => handleChange("metodePembayaran", m.id)}
                                    className={`py-4 rounded-2xl border transition-all font-bold text-sm ${isSelected ? "bg-[#1a1a1a] border-2" : "bg-[#1a1a1a] border-[#2a2a2a]"
                                        }`}
                                    style={isSelected ? { borderColor: m.color, color: m.color } : { color: "#555" }}
                                >
                                    {m.id}
                                </button>
                            );
                        })}
                    </div>
                    {errors.metodePembayaran && (
                        <p className="text-[#c0392b] text-xs mt-1.5">{errors.metodePembayaran}</p>
                    )}
                </div>

                {/* Catatan */}
                <SectionTitle label="Catatan" />
                <TextareaField label="" placeholder="Catatan khusus (opsional)"
                    value={form.catatan} onChange={(v) => handleChange("catatan", v)} rows={3} />

                {Object.keys(errors).length > 0 && (
                    <div className="bg-[#c0392b]/10 border border-[#c0392b]/30 rounded-xl px-4 py-3 flex gap-3">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
                            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                        <p className="text-[#c0392b] text-sm">Harap lengkapi semua field yang wajib diisi.</p>
                    </div>
                )}

                <button onClick={handleSubmit}
                    className="w-full bg-[#c0392b] text-white font-bold py-4 rounded-2xl text-sm tracking-wide flex items-center justify-center gap-2 active:scale-95 transition-transform"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    Simpan Perubahan
                </button>

                <div className="h-4" />
            </div>

            {/* Success Modal */}
            {showSuccess && (
                <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm">
                    <div className="bg-[#111] rounded-t-3xl w-full max-w-md px-6 pt-8 pb-10 border-t border-[#2a2a2a]">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-[#4aef88]/10 border border-[#4aef88]/30 rounded-full flex items-center justify-center mb-4">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4aef88" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                                </svg>
                            </div>
                            <p className="text-white text-lg font-bold mb-1">Data Berhasil Diperbarui!</p>
                            <p className="text-gray-500 text-sm mb-1">{form.nama}</p>
                            <p className="text-[#c0392b] text-xs font-semibold tracking-widest mb-6">{form.noMember}</p>
                            <button onClick={() => { setShowSuccess(false); navigate("/admin/member"); }}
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
            <div className={`bg-[#1a1a1a] border rounded-xl px-4 py-3 transition-colors focus-within:border-[#c0392b] ${error ? "border-[#c0392b]/60" : "border-[#2a2a2a]"}`}>
                <input type={type} placeholder={placeholder} value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="bg-transparent text-white text-sm w-full outline-none placeholder-gray-600"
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
            {label && <label className="text-gray-400 text-xs uppercase tracking-wider mb-2 block">{label}</label>}
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 focus-within:border-[#c0392b] transition-colors">
                <textarea placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)}
                    rows={rows} className="bg-transparent text-white text-sm w-full outline-none placeholder-gray-600 resize-none"
                />
            </div>
        </div>
    );
}