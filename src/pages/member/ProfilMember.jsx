import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function ProfilMember() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState(null);
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const fetchProfileData = async () => {
        setLoading(true);
        try {
            // Kita ambil dari dashboard saja karena sudah lengkap statsnya
            const response = await api.get("/member/dashboard");
            setData(response.data);
        } catch (err) {
            console.error("Gagal mengambil profil member:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfileData();
    }, []);

    const handleLogout = () => {
        setShowLogoutModal(true);
    };

    const confirmLogout = async () => {
        try {
            await api.post("/logout");
            localStorage.removeItem("victory_gym_token");
            localStorage.removeItem("victory_gym_user");
            navigate("/");
        } catch (err) {
            console.error("Logout gagal:", err);
            // Tetap hapus storage jika API gagal
            localStorage.removeItem("victory_gym_token");
            localStorage.removeItem("victory_gym_user");
            navigate("/");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">
                <div className="bg-[#111] px-5 pt-12 pb-4 flex justify-between items-center border-b border-[#1e1e1e]">
                    <div className="h-6 w-32 bg-[#1e1e1e] rounded animate-pulse mx-auto" />
                </div>
                <div className="px-4 mt-6 flex flex-col items-center">
                    <div className="w-20 h-20 bg-[#1e1e1e] rounded-3xl animate-pulse mb-4" />
                    <div className="h-6 w-40 bg-[#1e1e1e] rounded animate-pulse mb-2" />
                    <div className="h-4 w-24 bg-[#1e1e1e] rounded animate-pulse" />
                </div>
                <div className="px-4 mt-8 space-y-4">
                    <div className="h-20 bg-[#111] border border-[#1e1e1e] rounded-2xl animate-pulse" />
                    <div className="h-40 bg-[#111] border border-[#1e1e1e] rounded-2xl animate-pulse" />
                </div>
            </div>
        );
    }

    if (!data) return null;

    const { member, stats } = data;
    const initials = member.nama
        .split(" ")
        .slice(0, 2)
        .map((n) => n[0])
        .join("")
        .toUpperCase();

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">

            {/* Header */}
            <div className="bg-[#111] px-5 pt-12 pb-4 flex items-center justify-between">
                <button onClick={() => navigate("/member/dashboard")}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
                <p className="text-white text-base font-bold">Profil Saya</p>
                <button onClick={() => navigate("/member/profil/edit")}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                </button>
            </div>

            <div className="px-4 mt-4 space-y-3">

                {/* Avatar & Name */}
                <div className="flex flex-col items-center py-5">
                    <div className="relative mb-3">
                        <div className="w-20 h-20 bg-[#c0392b] rounded-3xl overflow-hidden flex items-center justify-center">
                            {member.foto_url ? (
                                <img src={member.foto_url} alt="avatar" className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-white text-3xl font-bold">{initials}</span>
                            )}
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-[3px] border-[#0a0a0a] ${member.status === 'aktif' ? 'bg-[#4aef88]' : 'bg-red-500'}`}></div>
                    </div>
                    <p className="text-white text-lg font-bold mb-1">{member.nama}</p>
                    <p className="text-gray-500 text-sm mb-3">{member.no_member}</p>
                    <div className={`bg-[#c0392b]/10 border border-[#c0392b]/30 rounded-lg px-4 py-1 ${member.status === 'expired' ? 'bg-red-500/10 border-red-500/30' : ''}`}>
                        <p className={`text-xs font-semibold uppercase tracking-widest ${member.status === 'expired' ? 'text-red-500' : 'text-[#c0392b]'}`}>
                            Member {member.status}
                        </p>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2">
                    {[
                        { value: stats.total_visits, label: "Kunjungan" },
                        { value: member.sisa_hari, label: "Sisa Hari" },
                        { value: stats.total_visits, label: "Check-in" }, // Placeholder for now
                    ].map((stat, i) => (
                        <div key={i} className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-3 text-center">
                            <p className="text-white text-xl font-bold">{stat.value}</p>
                            <p className="text-gray-600 text-[10px] uppercase tracking-wider mt-1 font-bold">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Informasi Pribadi */}
                <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-[#1a1a1a]">
                        <p className="text-gray-500 text-[10px] uppercase tracking-widest font-bold">Informasi Pribadi</p>
                    </div>
                    {[
                        {
                            icon: <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />,
                            icon2: <circle cx="12" cy="7" r="4" />,
                            label: "Nama Lengkap",
                            value: member.nama,
                            stroke: "#666",
                        },
                        {
                            icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>,
                            label: "Email",
                            value: member.email,
                            stroke: "#666",
                        },
                        {
                            icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />,
                            label: "No. HP",
                            value: member.no_hp,
                            stroke: "#666",
                        },
                        {
                            icon: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
                            label: "Alamat",
                            value: member.alamat || "-",
                            stroke: "#666",
                        },
                    ].map((item, i, arr) => (
                        <div key={i} className={`px-4 py-3 flex justify-between items-center ${i < arr.length - 1 ? "border-b border-[#1a1a1a]" : ""}`}>
                            <div className="flex items-center gap-3">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={item.stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    {item.icon}
                                    {item.icon2}
                                </svg>
                                <p className="text-gray-500 text-sm">{item.label}</p>
                            </div>
                            <p className="text-white text-sm font-medium">{item.value}</p>
                        </div>
                    ))}
                </div>

                {/* Keanggotaan */}
                <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-[#1a1a1a]">
                        <p className="text-gray-500 text-[10px] uppercase tracking-widest font-bold">Keanggotaan</p>
                    </div>
                    {[
                        { label: "Paket", value: member.paket, color: "text-white" },
                        { label: "Bergabung Sejak", value: new Date(member.tgl_daftar || member.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }), color: "text-white" },
                        { label: "Berlaku Hingga", value: member.tgl_habis ? new Date(member.tgl_habis).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "-", color: member.status === 'aktif' ? "text-[#4aef88]" : "text-red-500" },
                    ].map((item, i, arr) => (
                        <div key={i} className={`px-4 py-3 flex justify-between items-center ${i < arr.length - 1 ? "border-b border-[#1a1a1a]" : ""}`}>
                            <p className="text-gray-500 text-sm">{item.label}</p>
                            <p className={`text-sm font-semibold ${item.color}`}>{item.value}</p>
                        </div>
                    ))}
                </div>

                {/* Menu Aksi */}
                <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl overflow-hidden">
                    <button className="w-full px-4 py-3 flex justify-between items-center border-b border-[#1a1a1a]">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-[#1e1e1e] rounded-xl flex items-center justify-center">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4a9eff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                            </div>
                            <p className="text-white text-sm font-medium">Ubah Password</p>
                        </div>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                    </button>
                    <button onClick={handleLogout} className="w-full px-4 py-3 flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-[#1e1e1e] rounded-xl flex items-center justify-center">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                    <polyline points="16 17 21 12 16 7" />
                                    <line x1="21" y1="12" x2="9" y2="12" />
                                </svg>
                            </div>
                            <p className="text-[#c0392b] text-sm font-medium">Keluar</p>
                        </div>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                    </button>
                </div>

            </div>

            {/* Logout Confirmation Modal */}
            {showLogoutModal && (
                <div
                    className="fixed inset-0 z-50 flex items-end justify-center"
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
                        <p className="text-white text-lg font-bold text-center mb-1">Keluar dari Akun?</p>
                        <p className="text-gray-500 text-sm text-center mb-6">
                            Kamu akan keluar dari sesi ini. Pastikan data kamu sudah tersimpan.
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

            {/* Bottom Navigation */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#111] border-t border-[#1e1e1e] px-5 py-3 flex justify-around items-center">
                <button onClick={() => navigate("/member/dashboard")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    </svg>
                    <span className="text-gray-600 text-xs">Home</span>
                </button>
                <button onClick={() => navigate("/member/kartu")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                    </svg>
                    <span className="text-gray-600 text-xs">Kartu</span>
                </button>
                <button onClick={() => navigate("/member/progress")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                    <span className="text-gray-600 text-xs">Progress</span>
                </button>
                <button className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="text-[#c0392b] text-xs font-semibold">Profil</span>
                </button>
            </div>

        </div>
    );
}