import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const defaultTrainerData = {
    nama: "Budi Santoso",
    role: "Senior Personal Trainer",
    pengalaman: "5 Tahun",
    totalSesi: 1240,
    rating: 4.9,
    spesialisasi: "Bodybuilding, Weight Loss, Functional Training",
    email: "budi.trainer@victorygym.com",
    phone: "+62 812-3456-7890"
};

const getSavedTrainerData = () => {
    try {
        const saved = localStorage.getItem("victory_gym_trainer_data");
        return saved ? JSON.parse(saved) : defaultTrainerData;
    } catch {
        return defaultTrainerData;
    }
};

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

export default function EditProfilTrainer() {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const [form, setForm] = useState(getSavedTrainerData);
    const [avatarPreview, setAvatarPreview] = useState(
        () => localStorage.getItem("victory_gym_trainer_avatar") || null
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
        if (!form.phone.trim()) newErrors.phone = "Nomor telepon tidak boleh kosong";
        if (!form.pengalaman.trim()) newErrors.pengalaman = "Pengalaman tidak boleh kosong";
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

        localStorage.setItem("victory_gym_trainer_data", JSON.stringify(form));
        if (avatarPreview) {
            try {
                localStorage.setItem("victory_gym_trainer_avatar", avatarPreview);
            } catch (e) {
                localStorage.removeItem("victory_gym_trainer_avatar");
            }
        }
        
        setIsSaving(false);
        setSavedSuccess(true);
        setTimeout(() => navigate("/trainer/profil"), 1200);
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = async () => {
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
            <div className="bg-[#111] px-5 pt-12 pb-4 flex items-center justify-between border-b border-[#1a1a1a] sticky top-0 z-40">
                <button onClick={() => navigate("/trainer/profil")} className="w-10 h-10 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
                <p className="text-white text-base font-bold">Edit Profil Trainer</p>
                <div className="w-10" />
            </div>

            <div className="px-4 mt-6 space-y-6">
                {/* Success Banner */}
                {savedSuccess && (
                    <div className="bg-[#4aef88]/10 border border-[#4aef88]/20 rounded-2xl px-4 py-3 flex items-center gap-3 animate-in fade-in slide-in-from-top duration-300">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4aef88" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <p className="text-[#4aef88] text-sm font-semibold">Profil berhasil diperbarui!</p>
                    </div>
                )}

                {/* Avatar Section */}
                <div className="flex flex-col items-center py-4">
                    <div className="relative mb-3">
                        <div className="w-28 h-28 bg-[#111] border-4 border-[#1a1a1a] rounded-[40px] overflow-hidden flex items-center justify-center shadow-2xl">
                            {avatarPreview ? (
                                <img src={avatarPreview} alt="avatar" className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full bg-[#c0392b] flex items-center justify-center">
                                    <span className="text-white text-3xl font-black">{initials}</span>
                                </div>
                            )}
                        </div>
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="absolute -bottom-1 -right-1 w-10 h-10 bg-[#c0392b] rounded-2xl flex items-center justify-center border-4 border-[#0a0a0a] shadow-lg"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
                    <p className="text-gray-600 text-[10px] uppercase font-bold tracking-widest mt-2">Ketuk untuk ganti foto</p>
                </div>

                {/* Form */}
                <div className="space-y-4">
                    {/* Nama */}
                    <div>
                        <label className="text-gray-500 text-[10px] uppercase font-bold tracking-widest block mb-2 ml-1">Nama Lengkap</label>
                        <input
                            type="text"
                            value={form.nama}
                            onChange={(e) => handleChange("nama", e.target.value)}
                            className={`w-full bg-[#111] border rounded-2xl px-5 py-4 text-white text-sm outline-none transition-colors focus:border-[#c0392b] ${errors.nama ? "border-[#c0392b]" : "border-[#1e1e1e]"}`}
                            placeholder="Nama Lengkap"
                        />
                        {errors.nama && <p className="text-[#c0392b] text-[10px] mt-1 ml-1">{errors.nama}</p>}
                    </div>

                    {/* Spesialisasi */}
                    <div>
                        <label className="text-gray-500 text-[10px] uppercase font-bold tracking-widest block mb-2 ml-1">Spesialisasi</label>
                        <input
                            type="text"
                            value={form.spesialisasi}
                            onChange={(e) => handleChange("spesialisasi", e.target.value)}
                            className="w-full bg-[#111] border border-[#1e1e1e] rounded-2xl px-5 py-4 text-white text-sm outline-none focus:border-[#c0392b] transition-colors"
                            placeholder="Contoh: Bodybuilding, Weight Loss"
                        />
                    </div>

                    {/* Pengalaman */}
                    <div>
                        <label className="text-gray-500 text-[10px] uppercase font-bold tracking-widest block mb-2 ml-1">Pengalaman</label>
                        <input
                            type="text"
                            value={form.pengalaman}
                            onChange={(e) => handleChange("pengalaman", e.target.value)}
                            className={`w-full bg-[#111] border rounded-2xl px-5 py-4 text-white text-sm outline-none transition-colors focus:border-[#c0392b] ${errors.pengalaman ? "border-[#c0392b]" : "border-[#1e1e1e]"}`}
                            placeholder="Contoh: 5 Tahun"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="text-gray-500 text-[10px] uppercase font-bold tracking-widest block mb-2 ml-1">Email</label>
                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            className={`w-full bg-[#111] border rounded-2xl px-5 py-4 text-white text-sm outline-none transition-colors focus:border-[#c0392b] ${errors.email ? "border-[#c0392b]" : "border-[#1e1e1e]"}`}
                            placeholder="Email"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="text-gray-500 text-[10px] uppercase font-bold tracking-widest block mb-2 ml-1">Nomor Telepon</label>
                        <input
                            type="tel"
                            value={form.phone}
                            onChange={(e) => handleChange("phone", e.target.value)}
                            className={`w-full bg-[#111] border rounded-2xl px-5 py-4 text-white text-sm outline-none transition-colors focus:border-[#c0392b] ${errors.phone ? "border-[#c0392b]" : "border-[#1e1e1e]"}`}
                            placeholder="Nomor Telepon"
                        />
                    </div>
                </div>

                {/* Save Button */}
                <button
                    onClick={handleSave}
                    disabled={isSaving || savedSuccess}
                    className="w-full bg-[#c0392b] hover:bg-[#a93226] disabled:opacity-60 rounded-2xl py-4 flex items-center justify-center gap-3 transition-all mt-8"
                >
                    {isSaving ? (
                        <>
                            <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                            </svg>
                            <span className="text-white text-sm font-bold">Menyimpan...</span>
                        </>
                    ) : (
                        <span className="text-white text-sm font-bold">Simpan Perubahan</span>
                    )}
                </button>
            </div>
        </div>
    );
}
