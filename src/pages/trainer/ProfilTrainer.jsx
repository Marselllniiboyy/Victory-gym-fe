import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ProfilTrainer() {
    const navigate = useNavigate();
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

    const defaultTrainerData = {
        nama: "Budi Santoso",
        role: "Senior Personal Trainer",
        pengalaman: "5 Tahun",
        totalSesi: 1240,
        rating: 4.9,
        spesialisasi: ["Bodybuilding", "Weight Loss", "Functional Training"],
        email: "budi.trainer@victorygym.com",
        phone: "+62 812-3456-7890"
    };

    const getTrainerData = () => {
        const saved = localStorage.getItem("victory_gym_trainer_data");
        if (!saved) return defaultTrainerData;
        const parsed = JSON.parse(saved);
        // Convert specialization string back to array if needed
        if (typeof parsed.spesialisasi === "string") {
            parsed.spesialisasi = parsed.spesialisasi.split(",").map(s => s.trim());
        }
        return parsed;
    };

    const trainerData = getTrainerData();
    const avatar = localStorage.getItem("victory_gym_trainer_avatar");

    const handleLogout = () => {
        // Clear session or user data if needed
        navigate("/");
    };

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">

            {/* Profile Header Background */}
            <div className="h-48 bg-gradient-to-b from-[#c0392b]/20 to-transparent relative">
                <button
                    onClick={() => navigate("/trainer/dashboard")}
                    className="absolute top-12 left-5 w-10 h-10 bg-[#111]/80 backdrop-blur-md border border-white/10 rounded-xl flex items-center justify-center z-10"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
            </div>

            {/* Profile Info Card */}
            <div className="px-5 -mt-20 relative z-10">
                <div className="flex flex-col items-center">
                    <div className="w-32 h-32 bg-[#111] rounded-[40px] p-1 border-4 border-[#0a0a0a] shadow-2xl mb-4 overflow-hidden">
                        <div className="w-full h-full bg-[#c0392b] rounded-[36px] flex items-center justify-center overflow-hidden">
                            {avatar ? (
                                <img src={avatar} alt="profile" className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-white text-4xl font-black">
                                    {trainerData.nama.split(" ").map(n => n[0]).join("").toUpperCase()}
                                </span>
                            )}
                        </div>
                    </div>
                    <h1 className="text-white text-2xl font-black">{trainerData.nama}</h1>
                    <p className="text-[#c0392b] text-xs font-bold uppercase tracking-[0.2em] mt-1">{trainerData.role}</p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4 mt-8">
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-3xl p-4 text-center">
                        <p className="text-white text-lg font-black">{trainerData.pengalaman}</p>
                        <p className="text-gray-600 text-[9px] uppercase font-bold tracking-widest mt-1">Exp</p>
                    </div>
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-3xl p-4 text-center">
                        <p className="text-white text-lg font-black">{trainerData.totalSesi}</p>
                        <p className="text-gray-600 text-[9px] uppercase font-bold tracking-widest mt-1">Sesi</p>
                    </div>
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-3xl p-4 text-center">
                        <p className="text-white text-lg font-black">{trainerData.rating}</p>
                        <p className="text-gray-600 text-[9px] uppercase font-bold tracking-widest mt-1">Rating</p>
                    </div>
                </div>

                {/* Spesialisasi */}
                <div className="mt-8">
                    <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-3 pl-1">Spesialisasi</p>
                    <div className="flex flex-wrap gap-2">
                        {trainerData.spesialisasi.map((s, i) => (
                            <div key={i} className="bg-[#1a1a1a] border border-[#2a2a2a] px-4 py-2 rounded-2xl">
                                <span className="text-white text-xs font-semibold">{s}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Account Menu */}
                <div className="mt-8">
                    <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-3 pl-1">Akun & Pengaturan</p>
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-[32px] overflow-hidden">
                        <button
                            onClick={() => navigate("/trainer/profil/edit")}
                            className="w-full px-5 py-4 flex items-center justify-between hover:bg-white/5 transition-colors border-b border-[#1a1a1a]"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-9 h-9 bg-[#4a9eff]/10 rounded-xl flex items-center justify-center">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a9eff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                </div>
                                <p className="text-white text-sm font-semibold">Edit Profil</p>
                            </div>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </button>

                        <button className="w-full px-5 py-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-9 h-9 bg-[#f39c12]/10 rounded-xl flex items-center justify-center">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f39c12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                    </svg>
                                </div>
                                <p className="text-white text-sm font-semibold">Keamanan</p>
                            </div>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Logout Button */}
                <button
                    onClick={() => setShowLogoutConfirm(true)}
                    className="w-full mt-10 mb-6 bg-white/5 border border-white/10 rounded-[28px] py-4 text-[#c0392b] text-sm font-bold flex items-center justify-center gap-3 hover:bg-[#c0392b]/10 transition-colors"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1-2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    Keluar Aplikasi
                </button>
            </div>

            {/* Logout Confirmation Dialog */}
            {showLogoutConfirm && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
                    <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setShowLogoutConfirm(false)}></div>
                    <div className="relative w-full max-w-sm bg-[#111] border border-[#2a2a2a] rounded-[40px] p-8 text-center shadow-2xl animate-in fade-in zoom-in duration-300">
                        <div className="w-20 h-20 bg-[#c0392b]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1-2-2h4" />
                                <polyline points="16 17 21 12 16 7" />
                                <line x1="21" y1="12" x2="9" y2="12" />
                            </svg>
                        </div>
                        <h2 className="text-white text-xl font-black mb-3">Mau Keluar?</h2>
                        <p className="text-gray-500 text-sm leading-relaxed mb-8">Anda harus login kembali untuk mengakses data jadwal dan member.</p>
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={handleLogout}
                                className="w-full bg-[#c0392b] rounded-2xl py-4 text-white text-sm font-bold shadow-lg shadow-[#c0392b]/20"
                            >
                                Ya, Keluar
                            </button>
                            <button
                                onClick={() => setShowLogoutConfirm(false)}
                                className="w-full bg-white/5 rounded-2xl py-4 text-gray-500 text-sm font-bold"
                            >
                                Batal
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#111]/80 backdrop-blur-xl border-t border-[#1e1e1e] px-4 py-4 flex justify-around items-center z-50">
                <button onClick={() => navigate("/trainer/dashboard")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Home</span>
                </button>
                <button onClick={() => navigate("/trainer/jadwal")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Jadwal</span>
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
                <button className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="text-[#c0392b] text-[9px] font-black tracking-widest uppercase">Profil</span>
                </button>
            </div>

        </div>
    );
}
