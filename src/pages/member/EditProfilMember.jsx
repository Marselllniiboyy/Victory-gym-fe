import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const defaultData = {
    nama: "Made Marsel Biliana Wijaya",
    email: "marsel@email.com",
    noHp: "+62 812-3456-7890",
    alamat: "Singaraja, Bali",
};

const getSavedProfile = () => {
    try {
        const saved = localStorage.getItem("memberProfile");
        return saved ? JSON.parse(saved) : defaultData;
    } catch {
        return defaultData;
    }
};

// Kompres gambar ke max 300x300px dengan kualitas JPEG 70%
// agar tidak melebihi quota localStorage (~5MB)
const compressImage = (dataUrl, maxSize = 300, quality = 0.7) => {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
            const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
            const canvas = document.createElement("canvas");
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = dataUrl;
    });
};

export default function EditProfilMember() {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const [form, setForm] = useState(getSavedProfile);
    const [avatarPreview, setAvatarPreview] = useState(
        () => localStorage.getItem("memberAvatar") || null
    );
    const [errors, setErrors] = useState({});
    const [isSaving, setIsSaving] = useState(false);
    const [savedSuccess, setSavedSuccess] = useState(false);

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    };

    const validate = () => {
        const newErrors = {};
        if (!form.nama.trim()) newErrors.nama = "Nama tidak boleh kosong";
        if (!form.email.trim()) {
            newErrors.email = "Email tidak boleh kosong";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = "Format email tidak valid";
        }
        if (!form.noHp.trim()) newErrors.noHp = "No. HP tidak boleh kosong";
        if (!form.alamat.trim()) newErrors.alamat = "Alamat tidak boleh kosong";
        return newErrors;
    };

    const handleSave = async () => {
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        setIsSaving(true);
        // Simulate API call
        await new Promise((r) => setTimeout(r, 1200));
        // Simpan ke localStorage agar ProfilMember bisa membacanya5r5dfcawqsrawrqc
        localStorage.setItem("memberProfile", JSON.stringify(form));
        if (avatarPreview) {
            try {
                localStorage.setItem("memberAvatar", avatarPreview);
            } catch (e) {
                // Jika masih melebihi quota, hapus avatar lama dan coba lagi
                localStorage.removeItem("memberAvatar");
                try {
                    localStorage.setItem("memberAvatar", avatarPreview);
                } catch {
                    console.warn("Avatar terlalu besar untuk disimpan, dilewati.");
                }
            }
        }
        setIsSaving(false);
        setSavedSuccess(true);
        setTimeout(() => navigate("/member/profil"), 1200);
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = async () => {
            // Kompres sebelum set ke state agar size kecil saat di-save ke localStorage
            const compressed = await compressImage(reader.result);
            setAvatarPreview(compressed);
        };
        reader.readAsDataURL(file);
    };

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
                        <label className="text-gray-400 text-xs font-medium tracking-wider uppercase block mb-2">
                            Email
                        </label>
                        <div className={`bg-[#111] border rounded-xl px-4 py-3 flex items-center gap-3 transition-colors focus-within:border-[#c0392b] ${errors.email ? "border-[#c0392b]" : "border-[#2a2a2a]"}`}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                <polyline points="22,6 12,13 2,6" />
                            </svg>
                            <input
                                type="email"
                                value={form.email}
                                onChange={(e) => handleChange("email", e.target.value)}
                                placeholder="contoh@email.com"
                                className="bg-transparent text-white text-sm flex-1 outline-none placeholder-gray-600"
                            />
                        </div>
                        {errors.email && <p className="text-[#c0392b] text-xs mt-1 ml-1">{errors.email}</p>}
                    </div>

                    {/* No. HP */}
                    <div>
                        <label className="text-gray-400 text-xs font-medium tracking-wider uppercase block mb-2">
                            No. HP
                        </label>
                        <div className={`bg-[#111] border rounded-xl px-4 py-3 flex items-center gap-3 transition-colors focus-within:border-[#c0392b] ${errors.noHp ? "border-[#c0392b]" : "border-[#2a2a2a]"}`}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>
                            <input
                                type="tel"
                                value={form.noHp}
                                onChange={(e) => handleChange("noHp", e.target.value)}
                                placeholder="+62 8xx-xxxx-xxxx"
                                className="bg-transparent text-white text-sm flex-1 outline-none placeholder-gray-600"
                            />
                        </div>
                        {errors.noHp && <p className="text-[#c0392b] text-xs mt-1 ml-1">{errors.noHp}</p>}
                    </div>

                    {/* Alamat */}
                    <div>
                        <label className="text-gray-400 text-xs font-medium tracking-wider uppercase block mb-2">
                            Alamat
                        </label>
                        <div className={`bg-[#111] border rounded-xl px-4 py-3 flex items-start gap-3 transition-colors focus-within:border-[#c0392b] ${errors.alamat ? "border-[#c0392b]" : "border-[#2a2a2a]"}`}>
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
                        {errors.alamat && <p className="text-[#c0392b] text-xs mt-1 ml-1">{errors.alamat}</p>}
                    </div>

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
