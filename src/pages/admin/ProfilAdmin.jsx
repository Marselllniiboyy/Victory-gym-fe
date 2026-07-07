import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function ProfilAdmin() {
    const navigate = useNavigate();
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [admin, setAdmin] = useState({
        nama: "",
        email: "",
        role: "",
        bergabungSejak: ""
    });

    const fetchAdminProfil = async () => {
        setLoading(true);
        try {
            const response = await api.get("/user");
            const data = response.data;
            setAdmin({
                nama: data.name,
                email: data.email,
                role: data.role === "admin" ? "Administrator" : data.role,
                bergabungSejak: new Date(data.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
            });
        } catch (err) {
            console.error("Gagal mengambil profil admin:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAdminProfil();
    }, []);

    const handleLogout = () => {
        setShowLogoutModal(true);
    };

    const confirmLogout = async () => {
        try {
            await api.post("/logout");
        } catch (err) {
            console.error("Gagal logout dari server:", err);
        } finally {
            localStorage.removeItem("victory_gym_token");
            localStorage.removeItem("victory_gym_user");
            setShowLogoutModal(false);
            navigate("/");
        }
    };

    const menuItems = [
        { label: "Kelola Member", icon: "users", color: "#4a9eff", path: "/admin/member" },
        { label: "Scan QR Check-in", icon: "scan", color: "#4aef88", path: "/admin/scan" },
        { label: "Transaksi", icon: "trans", color: "#f39c12", path: "/admin/transaksi" },
        { label: "Ubah Password", icon: "lock", color: "#a78bfa", path: null },
    ];

    if (loading) {
        return (
            <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">
                <div className="bg-[#111] px-5 pt-12 pb-4 border-b border-[#1e1e1e]">
                    <div className="h-6 w-32 bg-[#1e1e1e] rounded animate-pulse mx-auto" />
                </div>
                <div className="px-4 mt-4 flex flex-col items-center py-6">
                    <div className="w-20 h-20 bg-[#1e1e1e] rounded-3xl animate-pulse mb-3" />
                    <div className="h-6 w-40 bg-[#1e1e1e] rounded animate-pulse mb-2" />
                    <div className="h-4 w-24 bg-[#1e1e1e] rounded animate-pulse" />
                </div>
                <div className="px-4 space-y-3">
                    <div className="h-32 bg-[#111] border border-[#1e1e1e] rounded-2xl animate-pulse" />
                    <div className="h-48 bg-[#111] border border-[#1e1e1e] rounded-2xl animate-pulse" />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">

            {/* Header */}
            <div className="bg-[#111] px-5 pt-12 pb-4 flex items-center justify-between border-b border-[#1e1e1e]">
                <button onClick={() => navigate("/admin/dashboard")}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
                <p className="text-white text-base font-bold">Profil Admin</p>
                <div className="w-5" />
            </div>

            <div className="px-4 mt-4 space-y-3">

                {/* Avatar */}
                <div className="flex flex-col items-center py-6">
                    <div className="w-20 h-20 bg-[#c0392b] rounded-3xl flex items-center justify-center mb-3">
                        <span className="text-white text-3xl font-bold">{admin.nama?.charAt(0)}</span>
                    </div>
                    <p className="text-white text-lg font-bold">{admin.nama}</p>
                    <div className="bg-[#c0392b]/10 border border-[#c0392b]/30 rounded-lg px-4 py-1 mt-2">
                        <p className="text-[#c0392b] text-xs font-semibold">{admin.role}</p>
                    </div>
                </div>

                {/* Info */}
                <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-[#1a1a1a]">
                        <p className="text-gray-500 text-xs uppercase tracking-widest">Informasi Akun</p>
                    </div>
                    {[
                        { label: "Email", value: admin.email },
                        { label: "Role", value: admin.role },
                        { label: "Bergabung Sejak", value: admin.bergabungSejak },
                    ].map((item, i, arr) => (
                        <div key={i} className={`px-4 py-3 flex justify-between items-center ${i < arr.length - 1 ? "border-b border-[#1a1a1a]" : ""}`}>
                            <p className="text-gray-500 text-sm">{item.label}</p>
                            <p className="text-white text-sm font-medium text-right">{item.value}</p>
                        </div>
                    ))}
                </div>

                {/* Menu */}
                <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl overflow-hidden">
                    {menuItems.map((item, i) => (
                        <button key={i} onClick={() => item.path && navigate(item.path)}
                            className={`w-full px-4 py-3 flex justify-between items-center ${i < menuItems.length - 1 ? "border-b border-[#1a1a1a]" : ""}`}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-[#1e1e1e] rounded-xl flex items-center justify-center">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={item.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        {item.icon === "users" && <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>}
                                        {item.icon === "scan" && <><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" /><line x1="8" y1="12" x2="16" y2="12" /></>}
                                        {item.icon === "trans" && <><rect x="2" y="3" width="6" height="4" rx="1" /><rect x="9" y="3" width="13" height="4" rx="1" /><rect x="2" y="10" width="6" height="4" rx="1" /><rect x="9" y="10" width="13" height="4" rx="1" /></>}
                                        {item.icon === "lock" && <><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>}
                                    </svg>
                                </div>
                                <p className="text-white text-sm font-medium">{item.label}</p>
                            </div>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </button>
                    ))}
                </div>

                {/* Logout */}
                <button onClick={handleLogout}
                    className="w-full bg-[#1e1e1e] border border-[#2a2a2a] rounded-2xl py-4 flex items-center justify-center gap-3 hover:border-[#c0392b] transition-colors"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    <span className="text-[#c0392b] text-sm font-semibold">Keluar</span>
                </button>

            </div>

            {/* Logout Confirmation Modal */}
            {showLogoutModal && (
                <div
                    className="fixed inset-0 z-[60] flex items-end justify-center"
                    style={{ backgroundColor: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
                    onClick={() => setShowLogoutModal(false)}
                >
                    <div
                        className="w-full max-w-md bg-[#111] rounded-t-3xl px-5 pt-6 pb-10"
                        style={{ boxShadow: "0 -8px 40px rgba(192,57,43,0.18)" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Handle bar */}
                        <div className="w-10 h-1 bg-[#333] rounded-full mx-auto mb-5" />

                        {/* Icon */}
                        <div className="flex justify-center mb-4">
                            <div className="w-14 h-14 bg-[#c0392b]/10 border border-[#c0392b]/30 rounded-2xl flex items-center justify-center">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                    <polyline points="16 17 21 12 16 7" />
                                    <line x1="21" y1="12" x2="9" y2="12" />
                                </svg>
                            </div>
                        </div>

                        {/* Text */}
                        <p className="text-white text-lg font-bold text-center mb-1">Keluar dari Admin?</p>
                        <p className="text-gray-500 text-sm text-center mb-6">
                            Anda akan keluar dari sesi administrator ini. Pastikan semua pekerjaan telah disimpan.
                        </p>

                        {/* Buttons */}
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowLogoutModal(false)}
                                className="flex-1 py-3 rounded-2xl bg-[#1e1e1e] text-white text-sm font-semibold"
                            >
                                Batal
                            </button>
                            <button
                                onClick={confirmLogout}
                                className="flex-1 py-3 rounded-2xl text-white text-sm font-bold"
                                style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)" }}
                            >
                                Ya, Keluar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#111]/80 backdrop-blur-xl border-t border-[#1e1e1e] px-4 py-4 flex justify-around items-center z-50">
                <button onClick={() => navigate("/admin/dashboard")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                        <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Dashboard</span>
                </button>
                <button onClick={() => navigate("/admin/member")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Member</span>
                </button>
                <button onClick={() => navigate("/admin/transaksi")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="3" width="6" height="4" rx="1" /><rect x="9" y="3" width="13" height="4" rx="1" />
                        <rect x="2" y="10" width="6" height="4" rx="1" /><rect x="9" y="10" width="13" height="4" rx="1" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Transaksi</span>
                </button>
                <button onClick={() => navigate("/admin/scan")} className="flex flex-col items-center gap-1.5">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                        <line x1="8" y1="12" x2="16" y2="12" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Scan</span>
                </button>
                <button className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="text-[#c0392b] text-[9px] font-black tracking-widest uppercase">Profil</span>
                </button>
            </div>

        </div>
    );
}