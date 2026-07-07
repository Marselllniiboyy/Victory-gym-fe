import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ProgressTrainer() {
    const navigate = useNavigate();
    const [members, setMembers] = useState([]);
    const [progressHistory, setProgressHistory] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedMember, setSelectedMember] = useState("");
    const [formData, setFormData] = useState({
        berat: "",
        lemak: "",
        otot: "",
        catatan: ""
    });

    useEffect(() => {
        const savedMembers = localStorage.getItem("victory_gym_members");
        if (savedMembers) setMembers(JSON.parse(savedMembers));

        const savedProgress = localStorage.getItem("victory_gym_progress");
        if (savedProgress) setProgressHistory(JSON.parse(savedProgress));
    }, []);

    const handleSaveProgress = () => {
        if (!selectedMember || !formData.berat) {
            alert("Pilih member dan isi berat badan minimal!");
            return;
        }

        const member = members.find(m => m.id === parseInt(selectedMember));
        const newRecord = {
            id: Date.now(),
            memberId: member.id,
            namaMember: member.nama,
            tanggal: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }),
            ...formData
        };

        const updatedHistory = [newRecord, ...progressHistory];
        setProgressHistory(updatedHistory);
        localStorage.setItem("victory_gym_progress", JSON.stringify(updatedHistory));
        
        setShowModal(false);
        setFormData({ berat: "", lemak: "", otot: "", catatan: "" });
        setSelectedMember("");
    };

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] overflow-x-hidden pb-24">
            
            {/* Header */}
            <div className="bg-[#111] px-5 pt-12 pb-6 border-b border-[#1e1e1e] sticky top-0 z-40">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => navigate("/trainer/dashboard")}
                            className="w-10 h-10 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl flex items-center justify-center"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="15 18 9 12 15 6" />
                            </svg>
                        </button>
                        <h1 className="text-white text-xl font-bold">Progress Member</h1>
                    </div>
                    <button 
                        onClick={() => setShowModal(true)}
                        className="w-10 h-10 bg-[#c0392b] rounded-xl flex items-center justify-center shadow-lg shadow-[#c0392b]/20"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                    </button>
                </div>

                <p className="text-gray-500 text-xs uppercase tracking-widest">Riwayat Pembaruan</p>
            </div>

            <div className="px-4 mt-6">
                {progressHistory.length > 0 ? (
                    <div className="space-y-4">
                        {progressHistory.map((p) => (
                            <div key={p.id} className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-4">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl flex items-center justify-center">
                                            <span className="text-white text-sm font-bold">{p.namaMember.charAt(0)}</span>
                                        </div>
                                        <div>
                                            <p className="text-white font-bold">{p.namaMember}</p>
                                            <p className="text-gray-600 text-[10px]">{p.tanggal}</p>
                                        </div>
                                    </div>
                                    <div className="bg-[#c0392b]/10 border border-[#c0392b]/20 px-2 py-1 rounded-lg">
                                        <p className="text-[#c0392b] text-[10px] font-black uppercase tracking-tighter">Updated</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-2 mb-3">
                                    <div className="bg-[#0a0a0a] rounded-xl p-2 text-center border border-[#1e1e1e]">
                                        <p className="text-gray-600 text-[9px] uppercase font-bold mb-1">Berat</p>
                                        <p className="text-white text-sm font-black">{p.berat}<span className="text-[9px] font-normal ml-0.5">kg</span></p>
                                    </div>
                                    <div className="bg-[#0a0a0a] rounded-xl p-2 text-center border border-[#1e1e1e]">
                                        <p className="text-gray-600 text-[9px] uppercase font-bold mb-1">Lemak</p>
                                        <p className="text-[#f39c12] text-sm font-black">{p.lemak}<span className="text-[9px] font-normal ml-0.5">%</span></p>
                                    </div>
                                    <div className="bg-[#0a0a0a] rounded-xl p-2 text-center border border-[#1e1e1e]">
                                        <p className="text-gray-600 text-[9px] uppercase font-bold mb-1">Otot</p>
                                        <p className="text-[#4aef88] text-sm font-black">{p.otot}<span className="text-[9px] font-normal ml-0.5">kg</span></p>
                                    </div>
                                </div>

                                {p.catatan && (
                                    <div className="bg-[#1a1a1a] rounded-xl p-3 border-l-2 border-[#c0392b]">
                                        <p className="text-gray-400 text-[11px] leading-relaxed italic">"{p.catatan}"</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="w-20 h-20 bg-[#111] rounded-full flex items-center justify-center mb-4 border border-[#1e1e1e]">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                            </svg>
                        </div>
                        <p className="text-gray-500 font-medium">Belum ada catatan progress</p>
                        <p className="text-gray-700 text-xs mt-1">Ketuk ikon (+) untuk mulai mencatat</p>
                    </div>
                )}
            </div>

            {/* Modal Tambah Progress */}
            {showModal && (
                <div className="fixed inset-0 z-[100] flex items-end justify-center px-4 pb-4">
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
                    <div className="relative w-full max-w-md bg-[#111] border border-[#2a2a2a] rounded-[32px] p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
                        <div className="w-12 h-1.5 bg-[#333] rounded-full mx-auto mb-6"></div>
                        <h2 className="text-white text-lg font-bold mb-6 text-center">Catat Progress Baru</h2>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-2 block">Pilih Member</label>
                                <select 
                                    value={selectedMember}
                                    onChange={(e) => setSelectedMember(e.target.value)}
                                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl py-3 px-4 text-white text-sm focus:outline-none focus:border-[#c0392b]"
                                >
                                    <option value="">-- Pilih Member --</option>
                                    {members.map(m => (
                                        <option key={m.id} value={m.id}>{m.nama}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-3 gap-3">
                                <div>
                                    <label className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-2 block text-center">Berat (kg)</label>
                                    <input 
                                        type="number"
                                        placeholder="70"
                                        value={formData.berat}
                                        onChange={(e) => setFormData({...formData, berat: e.target.value})}
                                        className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl py-3 px-4 text-white text-center text-sm focus:outline-none focus:border-[#c0392b]"
                                    />
                                </div>
                                <div>
                                    <label className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-2 block text-center">Lemak (%)</label>
                                    <input 
                                        type="number"
                                        placeholder="15"
                                        value={formData.lemak}
                                        onChange={(e) => setFormData({...formData, lemak: e.target.value})}
                                        className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl py-3 px-4 text-white text-center text-sm focus:outline-none focus:border-[#c0392b]"
                                    />
                                </div>
                                <div>
                                    <label className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-2 block text-center">Otot (kg)</label>
                                    <input 
                                        type="number"
                                        placeholder="35"
                                        value={formData.otot}
                                        onChange={(e) => setFormData({...formData, otot: e.target.value})}
                                        className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl py-3 px-4 text-white text-center text-sm focus:outline-none focus:border-[#c0392b]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-2 block">Catatan / Feedback</label>
                                <textarea 
                                    placeholder="Tulis saran atau evaluasi latihan..."
                                    value={formData.catatan}
                                    onChange={(e) => setFormData({...formData, catatan: e.target.value})}
                                    rows="3"
                                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl py-3 px-4 text-white text-sm focus:outline-none focus:border-[#c0392b] resize-none"
                                ></textarea>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button 
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl py-4 text-gray-500 text-sm font-bold"
                                >
                                    Batal
                                </button>
                                <button 
                                    onClick={handleSaveProgress}
                                    className="flex-2 bg-[#c0392b] rounded-2xl py-4 text-white text-sm font-bold shadow-lg shadow-[#c0392b]/20"
                                >
                                    Simpan Progress
                                </button>
                            </div>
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
                <button className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                    <span className="text-[#c0392b] text-[9px] font-black tracking-widest uppercase">Progress</span>
                </button>
                <button onClick={() => navigate("/trainer/profil")} className="flex flex-col items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="text-gray-600 text-[9px] font-black tracking-widest uppercase">Profil</span>
                </button>
            </div>

        </div>
    );
}
