import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Html5Qrcode } from "html5-qrcode";
import api from "../../api/axios";

export default function ScanQR() {
    const navigate = useNavigate();
    const scannerRef = useRef(null);
    const [scanning, setScanning] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");
    const [memberFound, setMemberFound] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchHistory = async () => {
        setLoading(true);
        try {
            const response = await api.get("/attendances");
            const mapped = response.data.map(c => ({
                ...c,
                noMember: c.no_member,
                sisaHari: c.sisa_hari,
                waktu: c.waktu.substring(0, 5),
                tanggal: new Date(c.tanggal).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
            }));
            setHistory(mapped);
        } catch (err) {
            console.error("Gagal mengambil riwayat check-in:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
        return () => {
            if (scannerRef.current) {
                scannerRef.current.stop().catch(() => { });
            }
        };
    }, []);

    const startScan = async () => {
        setError("");
        setResult(null);
        setMemberFound(null);

        try {
            const scanner = new Html5Qrcode("qr-reader");
            scannerRef.current = scanner;

            await scanner.start(
                { facingMode: "environment" },
                { fps: 10, qrbox: { width: 220, height: 220 } },
                (decodedText) => {
                    handleScanResult(decodedText);
                    scanner.stop().catch(() => { });
                    setScanning(false);
                },
                () => { }
            );
            setScanning(true);
        } catch (err) {
            setError("Kamera tidak dapat diakses. Pastikan izin kamera sudah diberikan.");
            setScanning(false);
        }
    };

    const stopScan = () => {
        if (scannerRef.current) {
            scannerRef.current.stop().catch(() => { });
        }
        setScanning(false);
    };

    const handleScanResult = async (text) => {
        setResult(text);

        // Format QR: VICTORYGYM:VG-2026-XXXX:NamaMember
        const parts = text.split(":");
        if (parts[0] !== "VICTORYGYM") {
            setMemberFound({ valid: false });
            return;
        }

        const noMember = parts[1];
        
        try {
            const response = await api.post("/attendances/check-in", { no_member: noMember });
            const data = response.data;
            
            const checkInData = {
                valid: true,
                noMember: data.no_member,
                nama: data.nama,
                waktu: data.waktu.substring(0, 5),
                tanggal: new Date(data.tanggal).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
                paket: data.paket,
                sisaHari: data.sisa_hari,
                status: data.status,
            };

            setMemberFound(checkInData);
            fetchHistory(); // Refresh history
        } catch (err) {
            console.error("Gagal check-in:", err);
            setMemberFound({ valid: false, noMember });
        }
    };

    const handleReset = () => {
        setResult(null);
        setMemberFound(null);
        setError("");
    };

    const todayCheckins = history.slice(0, 5);

    if (loading) {
        return (
            <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">
                <div className="bg-[#111] px-5 pt-12 pb-4 border-b border-[#1e1e1e]">
                    <div className="h-8 w-40 bg-[#1e1e1e] rounded animate-pulse" />
                </div>
                <div className="px-4 mt-4 space-y-4">
                    <div className="h-64 bg-[#111] border border-[#1e1e1e] rounded-3xl animate-pulse" />
                    <div className="space-y-2">
                        <div className="h-4 w-32 bg-[#1e1e1e] rounded animate-pulse" />
                        <div className="h-20 bg-[#111] border border-[#1e1e1e] rounded-2xl animate-pulse" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">

            {/* Header */}
            <div className="bg-[#111] px-5 pt-12 pb-4 flex items-center gap-4 border-b border-[#1e1e1e]">
                <button
                    onClick={() => navigate("/admin/dashboard")}
                    className="w-9 h-9 bg-[#1e1e1e] border border-[#2a2a2a] rounded-xl flex items-center justify-center"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
                <div>
                    <p className="text-gray-500 text-xs uppercase tracking-widest mb-0.5">Admin Panel</p>
                    <p className="text-white text-lg font-bold">Scan QR Check-in</p>
                </div>
            </div>

            <div className="px-4 mt-4 space-y-4">

                {/* Scanner Area */}
                {!memberFound && (
                    <div className="bg-[#111] border border-[#1e1e1e] rounded-3xl overflow-hidden">

                        {/* QR Viewfinder */}
                        <div className="relative bg-[#0a0a0a] flex items-center justify-center" style={{ minHeight: 280 }}>
                            <div id="qr-reader" className="w-full" />

                            {!scanning && !result && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                                    {/* Corner brackets */}
                                    <div className="relative w-48 h-48">
                                        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#c0392b] rounded-tl-lg"></div>
                                        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#c0392b] rounded-tr-lg"></div>
                                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#c0392b] rounded-bl-lg"></div>
                                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#c0392b] rounded-br-lg"></div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                                                <line x1="8" y1="12" x2="16" y2="12" />
                                            </svg>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 text-xs">Arahkan kamera ke QR Code member</p>
                                </div>
                            )}
                        </div>

                        {/* Scan Button */}
                        <div className="p-4">
                            {!scanning ? (
                                <button
                                    onClick={startScan}
                                    className="w-full bg-[#c0392b] hover:bg-[#a93226] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-colors"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                                        <line x1="8" y1="12" x2="16" y2="12" />
                                    </svg>
                                    Mulai Scan
                                </button>
                            ) : (
                                <button
                                    onClick={stopScan}
                                    className="w-full bg-[#1e1e1e] border border-[#2a2a2a] text-gray-400 font-bold py-4 rounded-2xl flex items-center justify-center gap-2"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="3" width="18" height="18" rx="2" />
                                    </svg>
                                    Stop Scan
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="bg-[#c0392b]/10 border border-[#c0392b]/30 rounded-2xl p-4 flex gap-3">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
                            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                        <p className="text-[#c0392b] text-sm">{error}</p>
                    </div>
                )}

                {/* Result: Member Ditemukan */}
                {memberFound && memberFound.valid && (
                    <div className="space-y-3">
                        {/* Success Banner */}
                        <div className="bg-[#0d2b1a] border border-[#4aef88]/30 rounded-2xl p-4 flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#4aef88]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4aef88" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[#4aef88] text-sm font-bold">Check-in Berhasil!</p>
                                <p className="text-[#4aef88]/60 text-xs">{memberFound.waktu} — {memberFound.tanggal}</p>
                            </div>
                        </div>

                        {/* Member Card */}
                        <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-[#c0392b] rounded-xl flex items-center justify-center">
                                    <span className="text-white text-lg font-bold">{memberFound.nama?.charAt(0)}</span>
                                </div>
                                <div>
                                    <p className="text-white text-base font-bold">{memberFound.nama}</p>
                                    <p className="text-gray-500 text-xs">{memberFound.noMember}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                                <div className="bg-[#1a1a1a] rounded-xl p-3">
                                    <p className="text-gray-600 text-xs mb-1">Paket</p>
                                    <p className="text-white text-sm font-semibold">{memberFound.paket}</p>
                                </div>
                                <div className="bg-[#1a1a1a] rounded-xl p-3">
                                    <p className="text-gray-600 text-xs mb-1">Sisa Hari</p>
                                    <p className={`text-sm font-semibold ${memberFound.sisaHari <= 3 ? "text-[#f39c12]" : "text-white"}`}>
                                        {memberFound.sisaHari} hari
                                    </p>
                                </div>
                                <div className="bg-[#1a1a1a] rounded-xl p-3 col-span-2">
                                    <p className="text-gray-600 text-xs mb-1">Status Keanggotaan</p>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${memberFound.status === "aktif" ? "bg-[#4aef88]" : memberFound.status === "hampir" ? "bg-[#f39c12]" : "bg-[#c0392b]"}`}></div>
                                        <p className={`text-sm font-semibold capitalize ${memberFound.status === "aktif" ? "text-[#4aef88]" : memberFound.status === "hampir" ? "text-[#f39c12]" : "text-[#c0392b]"}`}>
                                            {memberFound.status === "hampir" ? "Hampir Expired" : memberFound.status === "expired" ? "Expired" : "Aktif"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleReset}
                            className="w-full bg-[#c0392b] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                                <line x1="8" y1="12" x2="16" y2="12" />
                            </svg>
                            Scan Member Berikutnya
                        </button>
                    </div>
                )}

                {/* Result: Member Tidak Ditemukan */}
                {memberFound && !memberFound.valid && (
                    <div className="space-y-3">
                        <div className="bg-[#c0392b]/10 border border-[#c0392b]/30 rounded-2xl p-5 flex flex-col items-center gap-3 text-center">
                            <div className="w-12 h-12 bg-[#c0392b]/10 rounded-full flex items-center justify-center">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="15" y1="9" x2="9" y2="15" />
                                    <line x1="9" y1="9" x2="15" y2="15" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[#c0392b] text-sm font-bold">Member Tidak Ditemukan</p>
                                <p className="text-gray-600 text-xs mt-1">QR Code tidak valid atau member belum terdaftar di sistem</p>
                            </div>
                        </div>
                        <button
                            onClick={handleReset}
                            className="w-full bg-[#1e1e1e] border border-[#2a2a2a] text-gray-400 font-bold py-4 rounded-2xl"
                        >
                            Coba Scan Ulang
                        </button>
                    </div>
                )}

                {/* Riwayat Check-in Hari Ini */}
                {todayCheckins.length > 0 && (
                    <div>
                        <p className="text-gray-500 text-xs uppercase tracking-widest mb-3">Check-in Hari Ini</p>
                        <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl overflow-hidden">
                            {todayCheckins.map((c, i) => (
                                <div
                                    key={i}
                                    className={`px-4 py-3 flex justify-between items-center ${i < todayCheckins.length - 1 ? "border-b border-[#1a1a1a]" : ""}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-[#c0392b] rounded-lg flex items-center justify-center">
                                            <span className="text-white text-xs font-bold">{c.nama?.charAt(0)}</span>
                                        </div>
                                        <div>
                                            <p className="text-white text-xs font-semibold">{c.nama}</p>
                                            <p className="text-gray-600 text-xs">{c.paket}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[#4aef88] text-xs font-semibold">{c.waktu}</p>
                                        <p className="text-gray-600 text-xs">{c.noMember}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>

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
                        <rect x="2" y="17" width="6" height="4" rx="1" /><rect x="9" y="17" width="13" height="4" rx="1" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Transaksi</span>
                </button>
                <button className="flex flex-col items-center gap-1.5">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                        <line x1="8" y1="12" x2="16" y2="12" />
                    </svg>
                    <span className="text-[#c0392b] text-[9px] font-black tracking-widest uppercase">Scan</span>
                </button>
                <button onClick={() => navigate("/admin/profil")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Profil</span>
                </button>
            </div>

        </div>
    );
}