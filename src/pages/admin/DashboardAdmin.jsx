import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function DashboardAdmin() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        total_members: 0,
        active_members: 0,
        expiring_soon: 0,
        total_revenue_month: 0,
        weekly_revenue: [],
        recent_members: []
    });

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
            const response = await api.get("/dashboard");
            setStats(response.data);
        } catch (err) {
            console.error("Gagal mengambil data dashboard:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const { active_members, expiring_soon, total_revenue_month, weekly_revenue, recent_members } = stats;

    const maxRevenue = weekly_revenue.length > 0 
        ? Math.max(...weekly_revenue.map(d => d.amount)) 
        : 0;

    if (loading) {
        return (
            <div className="min-h-screen w-full bg-[#0a0a0a] text-white pb-24 overflow-x-hidden">
                {/* Header Skeleton */}
                <div className="bg-[#111] px-5 pt-12 pb-8 border-b border-[#1e1e1e] rounded-b-[40px]">
                    <div className="flex justify-between items-start mb-6">
                        <div className="space-y-2">
                            <div className="h-3 w-24 bg-[#1e1e1e] rounded-full animate-pulse" />
                            <div className="h-8 w-40 bg-[#1e1e1e] rounded-lg animate-pulse" />
                        </div>
                        <div className="w-12 h-12 bg-[#1e1e1e] rounded-2xl animate-pulse" />
                    </div>
                    <div className="h-32 bg-[#1e1e1e] rounded-3xl animate-pulse" />
                </div>

                <div className="px-5 mt-[-20px] relative z-10 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="h-28 bg-[#111] border border-[#1e1e1e] rounded-3xl animate-pulse" />
                        <div className="h-28 bg-[#111] border border-[#1e1e1e] rounded-3xl animate-pulse" />
                    </div>
                    <div className="h-48 bg-[#111] border border-[#1e1e1e] rounded-3xl animate-pulse" />
                    <div className="h-40 bg-[#111] border border-[#1e1e1e] rounded-3xl animate-pulse" />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] text-white pb-24 overflow-x-hidden">
            
            {/* Header Profil Admin */}
            <div className="bg-[#111] px-5 pt-12 pb-8 border-b border-[#1e1e1e] rounded-b-[40px]">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <p className="text-gray-500 text-xs uppercase tracking-[3px] mb-1">Welcome back,</p>
                        <h1 className="text-2xl font-black tracking-tight">Admin Victory</h1>
                    </div>
                    <div className="w-12 h-12 bg-[#c0392b] rounded-2xl flex items-center justify-center border-2 border-[#1e1e1e] shadow-lg shadow-red-900/20">
                        <span className="text-white font-black">AV</span>
                    </div>
                </div>

                {/* Main Stats highlight */}
                <div className="bg-gradient-to-br from-[#c0392b] to-[#8e2a1e] rounded-3xl p-6 shadow-2xl shadow-red-900/40 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:scale-150 transition-transform duration-700" />
                    <p className="text-white/70 text-xs uppercase tracking-widest font-bold mb-1">Total Pendapatan (Bulan Ini)</p>
                    <h2 className="text-3xl font-black tracking-tight mb-4">Rp {total_revenue_month.toLocaleString("id-ID")}</h2>
                    <div className="flex gap-4">
                        <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                            <span className="text-[10px] font-bold text-white uppercase tracking-wider">Live Stats</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-5 mt-[-20px] relative z-10 space-y-6">
                
                {/* Secondary Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <StatBox 
                        label="Member Aktif" 
                        value={active_members} 
                        icon={<UsersIcon color="#4aef88" />} 
                        color="#4aef88"
                    />
                    <StatBox 
                        label="Expiring Soon" 
                        value={expiring_soon} 
                        icon={<AlertIcon color="#f39c12" />} 
                        color="#f39c12"
                    />
                </div>

                {/* Revenue Chart Section */}
                <div className="bg-[#111] border border-[#1e1e1e] rounded-3xl p-5">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-sm font-bold tracking-wide uppercase">Performance Minggu Ini</h3>
                        <div className="text-[10px] text-gray-500 font-bold bg-[#1a1a1a] px-2 py-1 rounded-lg border border-[#2a2a2a]">7 HARI TERAKHIR</div>
                    </div>
                    
                    <div className="flex justify-between items-end h-32 gap-2 px-1">
                        {weekly_revenue.map((d, i) => {
                            const barHeight = maxRevenue > 0 ? (d.amount / maxRevenue) * 100 : 0;
                            return (
                                <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                                    <div className="w-full flex items-end justify-center h-24 relative">
                                        <div 
                                            className="w-full max-w-[12px] bg-gradient-to-t from-[#c0392b] to-[#ff473d] rounded-full transition-all duration-1000 ease-out group-hover:scale-x-125"
                                            style={{ height: `${barHeight}%` }}
                                        />
                                        <div className="absolute bottom-full mb-2 bg-[#1e1e1e] border border-[#2a2a2a] px-1.5 py-0.5 rounded text-[8px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                            {(d.amount/1000).toFixed(0)}k
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-bold text-gray-600 group-hover:text-white transition-colors">{d.day}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Quick Actions Title */}
                <div>
                    <h3 className="text-gray-500 text-[10px] font-black uppercase tracking-[2px] mb-4 ml-1">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <QuickAction 
                            onClick={() => navigate("/admin/member/tambah")}
                            label="Tambah Member" 
                            desc="Pendaftaran baru"
                            icon={<PlusIcon />}
                            color="#c0392b"
                        />
                        <QuickAction 
                            onClick={() => navigate("/admin/scan")}
                            label="Scan QR Code" 
                            desc="Check-in harian"
                            icon={<ScanIcon />}
                            color="#c0392b"
                        />
                    </div>
                </div>

                {/* Recent Member Activity */}
                <div className="bg-[#111] border border-[#1e1e1e] rounded-3xl overflow-hidden">
                    <div className="px-5 pt-5 pb-3 flex justify-between items-center border-b border-[#1e1e1e]/50">
                        <h3 className="text-xs font-bold tracking-widest uppercase">Member Terbaru</h3>
                        <button onClick={() => navigate("/admin/member")} className="text-[#c0392b] text-[10px] font-bold">LIHAT SEMUA</button>
                    </div>
                    <div className="p-2">
                        {recent_members.length > 0 ? (
                            recent_members.map((m, i) => (
                                <div key={m.id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-[#1a1a1a] flex items-center justify-center border border-[#2a2a2a]">
                                            <span className="text-xs font-bold text-[#c0392b]">{m.nama.charAt(0)}</span>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold">{m.nama}</p>
                                            <p className="text-[10px] text-gray-600">{m.paket}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-bold text-[#4aef88]">BARU</p>
                                        <p className="text-[9px] text-gray-700">{new Date(m.created_at).toLocaleDateString("id-ID")}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="py-8 text-center">
                                <p className="text-gray-600 text-xs italic">Belum ada aktivitas member.</p>
                            </div>
                        )}
                    </div>
                </div>

            </div>

            {/* Bottom Nav Admin */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#111]/80 backdrop-blur-xl border-t border-[#1e1e1e] px-4 py-4 flex justify-around items-center z-50">
                <BottomNavItem active label="Dashboard" icon={<DashIcon active />} />
                <BottomNavItem onClick={() => navigate("/admin/member")} label="Member" icon={<UsersIcon color="#555" />} />
                <BottomNavItem onClick={() => navigate("/admin/transaksi")} label="Transaksi" icon={<TransIcon />} />
                <BottomNavItem onClick={() => navigate("/admin/scan")} label="Scan" icon={<ScanIcon size={20} color="#555" />} />
                <BottomNavItem onClick={() => navigate("/admin/profil")} label="Profil" icon={<ProfileIcon />} />
            </div>

        </div>
    );
}

/* Helper Components */

function StatBox({ label, value, icon, color }) {
    return (
        <div className="bg-[#111] border border-[#1e1e1e] p-5 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:scale-125 transition-transform">{icon}</div>
            <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest mb-1">{label}</p>
            <p className="text-2xl font-black tracking-tight" style={{ color: "white" }}>{value}</p>
            <div className="mt-3 w-8 h-1 rounded-full" style={{ background: color }} />
        </div>
    );
}

function QuickAction({ label, desc, icon, color, onClick }) {
    return (
        <button onClick={onClick} className="bg-[#111] border border-[#1e1e1e] p-4 rounded-3xl flex flex-col gap-3 items-start hover:border-[#c0392b]/50 transition-colors group">
            <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-[#c0392b] transition-all">
                {icon}
            </div>
            <div className="text-left">
                <p className="text-[11px] font-black uppercase text-white tracking-widest">{label}</p>
                <p className="text-[9px] text-gray-600 font-medium">{desc}</p>
            </div>
        </button>
    );
}

function BottomNavItem({ label, icon, active, onClick }) {
    return (
        <button onClick={onClick} className="flex flex-col items-center gap-1.5 min-w-[50px]">
            <div className={`transition-all duration-300 ${active ? "scale-110 mb-0.5" : "scale-100"}`}>
                {icon}
            </div>
            <span className={`text-[9px] font-black tracking-widest uppercase transition-colors ${active ? "text-[#c0392b]" : "text-gray-600"}`}>
                {label}
            </span>
            {active && <div className="w-1 h-1 bg-[#c0392b] rounded-full mt-[-2px]" />}
        </button>
    );
}

/* Icons Hooks/Elements */

const UsersIcon = ({ color, size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);

const AlertIcon = ({ color, size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
);

const DashIcon = ({ active }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={active ? "#c0392b" : "#555"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
    </svg>
);

const PlusIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
);

const ScanIcon = ({ size = 16, color = "white" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" /><line x1="8" y1="12" x2="16" y2="12" />
    </svg>
);

const TransIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="6" height="4" rx="1" /><rect x="9" y="3" width="13" height="4" rx="1" /><rect x="2" y="10" width="6" height="4" rx="1" /><rect x="9" y="10" width="13" height="4" rx="1" /><rect x="2" y="17" width="6" height="4" rx="1" /><rect x="9" y="17" width="13" height="4" rx="1" />
    </svg>
);

const ProfileIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
    </svg>
);
