import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await api.post("/login", {
                email: email.trim(),
                password: password,
            });

            const { access_token, user } = response.data;

            // Simpan token dan data user
            localStorage.setItem("victory_gym_token", access_token);
            localStorage.setItem("victory_gym_user", JSON.stringify(user));

            // Redirect berdasarkan role
            if (user.role === "admin") {
                navigate("/admin/dashboard");
            } else if (user.role === "trainer") {
                navigate("/trainer/dashboard");
            } else {
                navigate("/member/dashboard");
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Login gagal. Periksa kembali email dan password.");
        } finally {
            setLoading(false);
        }
    };

    const loginSebagai = (role) => {
        if (role === "admin") {
            setEmail("admin@victory.com");
            setPassword("admin123");
        } else if (role === "trainer") {
            setEmail("trainer@victory.com");
            setPassword("trainer123");
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 w-full overflow-x-hidden">
            <div className="w-full max-w-sm">

                {/* Header */}

                <div className="flex flex-col items-center mb-10">
                    <div className="w-18 h-18 bg-[#c0392b] rounded-2xl flex items-center justify-center mb-4 p-4">
                        <svg width="42" height="42" viewBox="0 0 24 24" fill="none"
                            stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6.5 6.5h11M6.5 17.5h11M4 12h2m14 0h-2M6 9.5V6.5M18 9.5V6.5M6 14.5v3M18 14.5v3" />
                        </svg>
                    </div>
                    <h1 className="text-white text-2xl font-bold tracking-widest">VICTORY GYM</h1>
                    <p className="text-gray-500 text-xs tracking-[3px] uppercase mt-1">Fitness For Everyone</p>
                </div>

                {/* Card Form */}
                <div className="bg-[#111111] rounded-3xl p-7">
                    <h2 className="text-white text-xl font-bold mb-1">Selamat Datang</h2>
                    <p className="text-gray-500 text-sm mb-7">Masuk ke akun kamu</p>

                    <form onSubmit={handleLogin} className="space-y-4">
                        {error && (
                            <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-xs p-3 rounded-xl">
                                {error}
                            </div>
                        )}

                        {/* Email */}
                        <div>
                            <label className="text-gray-400 text-xs font-medium tracking-wider uppercase block mb-2">
                                Email
                            </label>
                            <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-3 flex items-center gap-3 focus-within:border-[#c0392b] transition-colors">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                    stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                                <input
                                    type="email"
                                    placeholder="contoh@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="bg-transparent text-white text-sm flex-1 outline-none placeholder-gray-600"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="text-gray-400 text-xs font-medium tracking-wider uppercase block mb-2">
                                Password
                            </label>
                            <div className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl px-4 py-3 flex items-center gap-3 focus-within:border-[#c0392b] transition-colors">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                    stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="bg-transparent text-white text-sm flex-1 outline-none placeholder-gray-600"
                                />
                                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                        stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        {showPassword
                                            ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" /><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" /><line x1="1" y1="1" x2="23" y2="23" /></>
                                            : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>
                                        }
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Lupa Password */}
                        <div className="text-right">
                            <button type="button" className="text-[#c0392b] text-sm font-medium">
                                Lupa password?
                            </button>
                        </div>

                        {/* Tombol Masuk */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full bg-[#c0392b] hover:bg-[#a93226] text-white font-bold py-4 rounded-xl tracking-wider transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            {loading ? "MEMPROSES..." : "MASUK"}
                        </button>

                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-3 my-5">
                        <div className="flex-1 h-px bg-[#222]"></div>
                        <span className="text-gray-600 text-xs">atau masuk sebagai</span>
                        <div className="flex-1 h-px bg-[#222]"></div>
                    </div>

                    {/* Role Buttons */}
                    <div className="grid grid-cols-2 gap-3 mb-7">
                        <button
                            type="button"
                            onClick={() => loginSebagai("admin")}
                            className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl p-3 flex flex-col items-center gap-2 hover:border-[#4a9eff] transition-colors"
                        >
                            <div className="w-8 h-8 bg-[#1e3a5f] rounded-lg flex items-center justify-center">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                    stroke="#4a9eff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </div>
                            <span className="text-gray-400 text-xs font-medium">Admin</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => loginSebagai("trainer")}
                            className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl p-3 flex flex-col items-center gap-2 hover:border-[#4aef88] transition-colors"
                        >
                            <div className="w-8 h-8 bg-[#1a3a2a] rounded-lg flex items-center justify-center">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                    stroke="#4aef88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                            </div>
                            <span className="text-gray-400 text-xs font-medium">Trainer</span>
                        </button>
                    </div>

                    <p className="text-center text-gray-600 text-sm">
                        Belum punya akun?{" "}
                        <button onClick={() => navigate("/register")} className="text-[#c0392b] font-semibold">Daftar</button>
                    </p>
                </div>

            </div>
        </div>
    );
}