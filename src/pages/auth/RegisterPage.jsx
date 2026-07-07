import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

const paketOptions = [
    { label: "Harian", price: "15k" },
    { label: "Bulanan", price: "150k" },
    { label: "3 Bulanan", price: "400k" },
    { label: "6 Bulanan", price: "600k" },
    { label: "Tahunan", price: "1.2jt" },
];

export default function RegisterPage() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const [form, setForm] = useState({
        nama: "",
        email: "",
        password: "",
        no_hp: "",
        paket: "Bulanan",
        jenis_kelamin: "Laki-laki",
        metode_pembayaran: "Transfer",
    });
    const [buktiFile, setBuktiFile] = useState(null);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setBuktiFile(e.target.files[0]);
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData();
        Object.keys(form).forEach(key => formData.append(key, form[key]));
        if (buktiFile) {
            formData.append('bukti_pembayaran', buktiFile);
        }

        try {
            await api.post("/register", formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            setSuccess(true);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Pendaftaran gagal. Pastikan email belum terdaftar.");
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 w-full">
                <div className="w-full max-w-sm bg-[#111] rounded-3xl p-8 text-center border border-[#1e1e1e]">
                    <div className="w-20 h-20 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4aef88" strokeWidth="2.5">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                    </div>
                    <h2 className="text-white text-xl font-bold mb-2">Pendaftaran Berhasil!</h2>
                    <p className="text-gray-500 text-sm mb-8">
                        Pendaftaran kamu telah terkirim. Admin akan memverifikasi bukti pembayaran kamu segera.
                    </p>
                    <button
                        onClick={() => navigate("/")}
                        className="w-full bg-[#c0392b] text-white font-bold py-4 rounded-xl transition-all"
                    >
                        KEMBALI KE LOGIN
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 w-full overflow-x-hidden py-10">
            <div className="w-full max-w-sm">

                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-[#c0392b] rounded-2xl flex items-center justify-center mb-4 p-3">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><polyline points="16 11 18 13 22 9" />
                        </svg>
                    </div>
                    <h1 className="text-white text-xl font-bold tracking-widest uppercase text-center">Join Victory Gym</h1>
                </div>

                <div className="bg-[#111111] rounded-3xl p-7 border border-[#1e1e1e]">
                    <form onSubmit={handleRegister} className="space-y-4">
                        {error && (
                            <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-xs p-3 rounded-xl text-center">
                                {error}
                            </div>
                        )}

                        <div className="space-y-4">
                            <div>
                                <label className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1.5 block">Nama Lengkap</label>
                                <input
                                    required
                                    name="nama"
                                    value={form.nama}
                                    onChange={handleChange}
                                    className="w-full bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#c0392b]"
                                    placeholder="Masukkan nama anda"
                                />
                            </div>
                            <div>
                                <label className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1.5 block">Email</label>
                                <input
                                    required
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className="w-full bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#c0392b]"
                                    placeholder="email@example.com"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1.5 block">WhatsApp</label>
                                    <input
                                        required
                                        name="no_hp"
                                        value={form.no_hp}
                                        onChange={handleChange}
                                        className="w-full bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#c0392b]"
                                        placeholder="08..."
                                    />
                                </div>
                                <div>
                                    <label className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1.5 block">J. Kelamin</label>
                                    <select
                                        name="jenis_kelamin"
                                        value={form.jenis_kelamin}
                                        onChange={handleChange}
                                        className="w-full bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#c0392b]"
                                    >
                                        <option value="Laki-laki">Laki-laki</option>
                                        <option value="Perempuan">Perempuan</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1.5 block">Password</label>
                                <input
                                    required
                                    type="password"
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    className="w-full bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#c0392b]"
                                    placeholder="Min. 6 karakter"
                                />
                            </div>
                            <div>
                                <label className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1.5 block">Pilih Paket</label>
                                <select
                                    name="paket"
                                    value={form.paket}
                                    onChange={handleChange}
                                    className="w-full bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#c0392b] appearance-none"
                                >
                                    {paketOptions.map(p => (
                                        <option key={p.label} value={p.label}>{p.label} - {p.price}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1.5 block">Metode Pembayaran</label>
                                <select
                                    name="metode_pembayaran"
                                    value={form.metode_pembayaran}
                                    onChange={handleChange}
                                    className="w-full bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#c0392b]"
                                >
                                    <option value="Transfer">Transfer Bank</option>
                                    <option value="QRIS">QRIS</option>
                                    <option value="Tunai">Tunai (Bayar di Gym)</option>
                                </select>
                            </div>

                            {form.metode_pembayaran !== "Tunai" && (
                                <div className="pt-2">
                                    <label className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-3 block">Bukti {form.metode_pembayaran} (Screenshot)</label>
                                    <div className="relative">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                        />
                                        <div className="bg-[#1c1c1c] border-2 border-dashed border-[#2a2a2a] rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:border-[#c0392b] transition-colors">
                                            {buktiFile ? (
                                                <div className="flex items-center gap-2 text-[#4aef88]">
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M20 6L9 17l-5-5" />
                                                    </svg>
                                                    <span className="text-xs font-bold truncate max-w-[200px]">{buktiFile.name}</span>
                                                </div>
                                            ) : (
                                                <>
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
                                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                                                    </svg>
                                                    <span className="text-gray-600 text-xs font-medium">Klik untuk upload bukti</span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full bg-[#c0392b] text-white font-bold py-4 rounded-xl mt-4 tracking-widest active:scale-95 transition-all ${loading ? 'opacity-50' : ''}`}
                        >
                            {loading ? "MENDAFTAR..." : "DAFTAR SEKARANG"}
                        </button>
                    </form>

                    <p className="text-center text-gray-600 text-sm mt-6">
                        Sudah punya akun?{" "}
                        <button onClick={() => navigate("/")} className="text-[#c0392b] font-semibold">Login</button>
                    </p>
                </div>
            </div>
        </div>
    );
}
