import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { toPng } from "html-to-image";

const memberData = {
    noMember: "VG-2026-0051",
    nama: "Made Marsel",
    paket: "Bulanan",
    berlakuHingga: "20 Mei 2026",
    totalKunjungan: 48,
};

const recentVisits = [
    { label: "Hari ini", time: "09:32", active: true },
    { label: "Kemarin", time: "07:15", active: false },
    { label: "18 Apr 2026", time: "08:45", active: false },
];

export default function KartuDigital() {
    const navigate = useNavigate();
    const kartuRef = useRef(null);

    const handleDownload = async () => {
        if (!kartuRef.current) return;
        try {
            const dataUrl = await toPng(kartuRef.current, {
                backgroundColor: "#111111",
                pixelRatio: 2,
            });
            const link = document.createElement("a");
            link.download = `KartuMember_${memberData.noMember}.png`;
            link.href = dataUrl;
            link.click();
        } catch (err) {
            console.error("Gagal download kartu:", err);
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">

            {/* Header */}
            <div className="bg-[#111] px-5 pt-12 pb-4 flex items-center justify-between">
                <button onClick={() => navigate("/member/dashboard")} className="flex items-center gap-2">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
                <p className="text-white text-base font-bold">Kartu Member Digital</p>
                <div className="w-5"></div>
            </div>

            <div className="px-4 mt-4 space-y-3">

                {/* Digital Card — ini yang akan di-download */}
                <div
                    ref={kartuRef}
                    className="bg-[#111] border border-[#2a2a2a] rounded-3xl p-6 relative overflow-hidden"
                >
                    {/* Decorative */}
                    <div className="absolute -top-8 -right-8 w-32 h-32 bg-[#c0392b] rounded-full opacity-10"></div>
                    <div className="absolute -bottom-10 -left-5 w-28 h-28 bg-[#c0392b] rounded-full opacity-8"></div>

                    {/* Card Header */}
                    <div className="flex justify-between items-start mb-5 relative z-10">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-[#c0392b] rounded-xl flex items-center justify-center">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M6.5 6.5h11M6.5 17.5h11M4 12h2m14 0h-2M6 9.5V6.5M18 9.5V6.5M6 14.5v3M18 14.5v3" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-white text-sm font-bold tracking-wider">VICTORY GYM</p>
                                <p className="text-gray-600 text-xs">Fitness For Everyone</p>
                            </div>
                        </div>
                        <div className="bg-[#c0392b] rounded-lg px-3 py-1">
                            <p className="text-white text-xs font-bold">AKTIF</p>
                        </div>
                    </div>

                    {/* QR Code */}
                    <div className="flex justify-center mb-5 relative z-10">
                        <div className="bg-white rounded-2xl p-3">
                            <QRCodeSVG
                                value={`VICTORYGYM:${memberData.noMember}:${memberData.nama}`}
                                size={140}
                                bgColor="#ffffff"
                                fgColor="#111111"
                                level="H"
                            />
                        </div>
                    </div>

                    {/* Nomor Member */}
                    <p className="text-gray-500 text-xs text-center tracking-widest uppercase mb-1 relative z-10">
                        No. Member
                    </p>
                    <p className="text-[#c0392b] text-sm font-bold text-center tracking-[3px] mb-4 relative z-10">
                        {memberData.noMember}
                    </p>

                    {/* Member Info */}
                    <div className="border-t border-[#2a2a2a] pt-4 relative z-10">
                        <div className="flex justify-between mb-3">
                            <div>
                                <p className="text-gray-600 text-xs uppercase tracking-wider mb-1">Nama</p>
                                <p className="text-white text-sm font-bold">{memberData.nama}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-gray-600 text-xs uppercase tracking-wider mb-1">Paket</p>
                                <p className="text-white text-sm font-bold">{memberData.paket}</p>
                            </div>
                        </div>
                        <div className="flex justify-between">
                            <div>
                                <p className="text-gray-600 text-xs uppercase tracking-wider mb-1">Berlaku Hingga</p>
                                <p className="text-white text-sm font-semibold">{memberData.berlakuHingga}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-gray-600 text-xs uppercase tracking-wider mb-1">Kunjungan</p>
                                <p className="text-white text-sm font-semibold">{memberData.totalKunjungan}x total</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                    <button
                        onClick={handleDownload}
                        className="bg-[#c0392b] hover:bg-[#a93226] rounded-2xl py-4 flex items-center justify-center gap-2 transition-colors"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        <span className="text-white text-sm font-bold">Download</span>
                    </button>
                    <button
                        onClick={() => {
                            if (navigator.share) {
                                navigator.share({ title: "Kartu Member Victory Gym", text: memberData.noMember });
                            }
                        }}
                        className="bg-[#1c1c1c] border border-[#2a2a2a] hover:border-[#555] rounded-2xl py-4 flex items-center justify-center gap-2 transition-colors"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
                            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                        </svg>
                        <span className="text-gray-400 text-sm font-semibold">Bagikan</span>
                    </button>
                </div>

                {/* Info Note */}
                <div className="bg-[#1a1a0a] border border-[#3a3010] rounded-2xl p-3 flex gap-3">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f39c12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <p className="text-[#a0852a] text-xs leading-relaxed">
                        Download atau screenshot kartu ini, simpan di HP kamu. Tunjukkan ke admin saat masuk gym untuk di-scan.
                    </p>
                </div>

                {/* Recent Visits */}
                <div>
                    <p className="text-gray-500 text-xs uppercase tracking-widest mb-3">Riwayat Kunjungan</p>
                    <div className="bg-[#111] rounded-2xl overflow-hidden border border-[#1e1e1e]">
                        {recentVisits.map((visit, i) => (
                            <div
                                key={i}
                                className={`px-4 py-3 flex justify-between items-center ${i < recentVisits.length - 1 ? "border-b border-[#1a1a1a]" : ""}`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-2 h-2 rounded-full ${visit.active ? "bg-[#4aef88]" : "bg-[#555]"}`}></div>
                                    <p className={`text-sm font-medium ${visit.active ? "text-white" : "text-gray-500"}`}>
                                        {visit.label}
                                    </p>
                                </div>
                                <p className="text-gray-600 text-xs">{visit.time}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Bottom Navigation */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#111] border-t border-[#1e1e1e] px-5 py-3 flex justify-around items-center">
                <button onClick={() => navigate("/member/dashboard")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    </svg>
                    <span className="text-gray-600 text-xs">Home</span>
                </button>
                <button className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#c0392b" stroke="none">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                    </svg>
                    <span className="text-[#c0392b] text-xs font-semibold">Kartu</span>
                </button>
                <button onClick={() => navigate("/member/progress")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                    <span className="text-gray-600 text-xs">Progress</span>
                </button>
                <button onClick={() => navigate("/member/profil")} className="flex flex-col items-center gap-1">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="text-gray-600 text-xs">Profil</span>
                </button>
            </div>

        </div>
    );
}