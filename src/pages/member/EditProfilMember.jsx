import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function EditProfilMember() {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const [form, setForm] = useState({
        nama: "",
        email: "",
        no_hp: "",
        alamat: "",
        jenis_kelamin: "",
    });
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState({});
    const [isSaving, setIsSaving] = useState(false);
    const [savedSuccess, setSavedSuccess] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/member/profile");
                const { nama, email, no_hp, alamat, jenis_kelamin, foto_url } = response.data;
                setForm({ nama, email, no_hp, alamat: alamat || "", jenis_kelamin });
                if (foto_url) setAvatarPreview(foto_url);
            } catch (err) {
                console.error("Gagal ambil profil:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    };

    const validate = () => {
        const newErrors = {};
        if (!form.nama.trim()) newErrors.nama = "Nama tidak boleh kosong";
        if (!form.no_hp.trim()) newErrors.no_hp = "No. HP tidak boleh kosong";
        if (!form.jenis_kelamin) newErrors.jenis_kelamin = "Pilih jenis kelamin";
        return newErrors;
    };

    const handleSave = async () => {
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        setIsSaving(true);
        setErrors({}); // Reset errors
        try {
            const formData = new FormData();
            formData.append("_method", "PUT");
            formData.append("nama", form.nama);
            formData.append("no_hp", form.no_hp);
            formData.append("alamat", form.alamat || "");
            formData.append("jenis_kelamin", form.jenis_kelamin);
            if (selectedFile) {
                formData.append("foto", selectedFile);
            }

            await api.post("/member/profile/update", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            setSavedSuccess(true);
            // Update local storage user name if changed
            const user = JSON.parse(localStorage.getItem("victory_gym_user") || "{}");
            localStorage.setItem("victory_gym_user", JSON.stringify({ ...user, name: form.nama }));
            
            setTimeout(() => navigate("/member/profil"), 1200);
        } catch (err) {
            console.error("Gagal simpan profil:", err);
            if (err.response && err.response.status === 422) {
                setErrors(err.response.data.errors);
            } else {
                alert("Gagal menyimpan profil. Silakan coba lagi.");
            }
        } finally {
            setIsSaving(false);
        }
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        // Preview local
        const reader = new FileReader();
        reader.onloadend = () => {
            setAvatarPreview(reader.result);
        };
        reader.readAsDataURL(file);
        setSelectedFile(file);
    };

    if (loading) {
        return (
            <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-10">
                <div className="bg-[#111] px-5 pt-12 pb-4 border-b border-[#1a1a1a]">
                    <div className="h-6 w-32 bg-[#1e1e1e] rounded animate-pulse mx-auto" />
                </div>
                <div className="px-4 mt-8 flex flex-col items-center">
                    <div className="w-24 h-24 bg-[#1e1e1e] rounded-3xl animate-pulse mb-4" />
                    <div className="space-y-4 w-full">
                        <div className="h-14 bg-[#111] border border-[#1e1e1e] rounded-xl animate-pulse" />
                        <div className="h-14 bg-[#111] border border-[#1e1e1e] rounded-xl animate-pulse" />
                        <div className="h-14 bg-[#111] border border-[#1e1e1e] rounded-xl animate-pulse" />
                    </div>
                </div>
            </div>
        );
    }

    const initials = form.nama
        .split(" ")
        .slice(0, 2)
        .map((n) => n[0])
        .join("")
        .toUpperCase();

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-10">

            {/* Header */}
            <div className="bg-[#111] px-5 pt-12 pb-4 flex items-center justify-between border-b border-[#1a1a1a]">
                <button onClick={() => navigate("/member/profil")} className="flex items-center gap-2">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
                <p className="text-white text-base font-bold">Edit Profil</p>
                <div className="w-5" />
            </div>

            <div className="px-4 mt-6 space-y-5">

                {/* Success Banner */}
                {savedSuccess && (
                    <div className="bg-[#0d2b1a] border border-[#1f5c35] rounded-2xl px-4 py-3 flex items-center gap-3">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4aef88" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <p className="text-[#4aef88] text-sm font-semibold">Profil berhasil disimpan!</p>
                    </div>
                )}

                {/* Avatar Section */}
                <div className="flex flex-col items-center py-4">
                    <div className="relative mb-3">
                        <div className="w-24 h-24 bg-[#c0392b] rounded-3xl overflow-hidden flex items-center justify-center">
                            {avatarPreview ? (
                                <img src={avatarPreview} alt="avatar" className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-white text-3xl font-bold">{initials}</span>
                            )}
                        </div>
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#c0392b] rounded-full flex items-center justify-center border-2 border-[#0a0a0a] shadow-lg"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                                <circle cx="12" cy="13" r="4" />
                            </svg>
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleAvatarChange}
                        />
                    </div>
                    <p className="text-gray-500 text-xs mt-2">Ketuk ikon kamera untuk ganti foto</p>
                </div>

                {/* Form */}
                <div className="space-y-4">

                    {/* Nama */}
                    <div>
                        <label className="text-gray-400 text-xs font-medium tracking-wider uppercase block mb-2">
                            Nama Lengkap
                        </label>
                        <div className={`bg-[#111] border rounded-xl px-4 py-3 flex items-center gap-3 transition-colors focus-within:border-[#c0392b] ${errors.nama ? "border-[#c0392b]" : "border-[#2a2a2a]"}`}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                            <input
                                type="text"
                                value={form.nama}
                                onChange={(e) => handleChange("nama", e.target.value)}
                                placeholder="Nama lengkap kamu"
                                className="bg-transparent text-white text-sm flex-1 outline-none placeholder-gray-600"
                            />
                        </div>
                        {errors.nama && <p className="text-[#c0392b] text-xs mt-1 ml-1">{errors.nama}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="text-gray-400 text-xs font-medium tracking-wider uppercase block mb-2 opacity-50">
                            Email (Tidak dapat diubah)
                        </label>
                        <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-xl px-4 py-3 flex items-center gap-3 opacity-50 cursor-not-allowed">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                <polyline points="22,6 12,13 2,6" />
                            </svg>
                            <input
                                type="email"
                                disabled
                                value={form.email}
                                className="bg-transparent text-gray-600 text-sm flex-1 outline-none cursor-not-allowed"
                            />
                        </div>
                    </div>

                    {/* No. HP */}
                    <div>
                        <label className="text-gray-400 text-xs font-medium tracking-wider uppercase block mb-2">
                            No. HP
                        </label>
                        <div className={`bg-[#111] border rounded-xl px-4 py-3 flex items-center gap-3 transition-colors focus-within:border-[#c0392b] ${errors.no_hp ? "border-[#c0392b]" : "border-[#2a2a2a]"}`}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>
                            <input
                                type="tel"
                                value={form.no_hp}
                                onChange={(e) => handleChange("no_hp", e.target.value)}
                                placeholder="08xx-xxxx-xxxx"
                                className="bg-transparent text-white text-sm flex-1 outline-none placeholder-gray-600"
                            />
                        </div>
                        {errors.no_hp && <p className="text-[#c0392b] text-xs mt-1 ml-1">{errors.no_hp}</p>}
                    </div>

                    {/* Alamat */}
                    <div>
                        <label className="text-gray-400 text-xs font-medium tracking-wider uppercase block mb-2">
                            Alamat
                        </label>
                        <div className="bg-[#111] border border-[#2a2a2a] rounded-xl px-4 py-3 flex items-start gap-3 transition-colors focus-within:border-[#c0392b]">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 flex-shrink-0">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                            <textarea
                                value={form.alamat}
                                onChange={(e) => handleChange("alamat", e.target.value)}
                                placeholder="Alamat lengkap kamu"
                                rows={2}
                                className="bg-transparent text-white text-sm flex-1 outline-none placeholder-gray-600 resize-none"
                            />
                        </div>
                    </div>

                    {/* Jenis Kelamin */}
                    <div>
                        <label className="text-gray-400 text-xs font-medium tracking-wider uppercase block mb-2">
                            Jenis Kelamin
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                            {["Laki-laki", "Perempuan"].map((jk) => (
                                <button
                                    key={jk}
                                    type="button"
                                    onClick={() => handleChange("jenis_kelamin", jk)}
                                    className={`py-3 rounded-xl border text-sm font-medium transition-all ${
                                        form.jenis_kelamin === jk
                                            ? "bg-[#c0392b]/10 border-[#c0392b] text-white"
                                            : "bg-[#111] border-[#2a2a2a] text-gray-500 hover:border-[#444]"
                                    } ${errors.jenis_kelamin ? "border-[#c0392b]" : ""}`}
                                >
                                    {jk}
                                </button>
                            ))}
                        </div>
                        {errors.jenis_kelamin && <p className="text-[#c0392b] text-xs mt-1 ml-1">{Array.isArray(errors.jenis_kelamin) ? errors.jenis_kelamin[0] : errors.jenis_kelamin}</p>}
                    </div>

                    {errors.foto && (
                        <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                            <p className="text-red-500 text-xs font-medium">{Array.isArray(errors.foto) ? errors.foto[0] : errors.foto}</p>
                        </div>
                    )}

                </div>

                {/* Info Note */}
                <div className="bg-[#111] border border-[#2a2a2a] rounded-2xl px-4 py-3 flex gap-3">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4a9eff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <p className="text-gray-600 text-xs leading-relaxed">
                        Data kamu tersimpan dengan aman. Perubahan akan langsung terlihat di profil kamu.
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                        onClick={() => navigate("/member/profil")}
                        className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-2xl py-4 text-gray-400 text-sm font-semibold hover:border-[#555] transition-colors"
                    >
                        Batal
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isSaving || savedSuccess}
                        className="bg-[#c0392b] hover:bg-[#a93226] disabled:opacity-60 disabled:cursor-not-allowed rounded-2xl py-4 flex items-center justify-center gap-2 transition-colors"
                    >
                        {isSaving ? (
                            <>
                                <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                                </svg>
                                <span className="text-white text-sm font-bold">Menyimpan...</span>
                            </>
                        ) : savedSuccess ? (
                            <>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                                <span className="text-white text-sm font-bold">Tersimpan!</span>
                            </>
                        ) : (
                            <span className="text-white text-sm font-bold">Simpan Perubahan</span>
                        )}
                    </button>
                </div>

            </div>
        </div>
    );
}
