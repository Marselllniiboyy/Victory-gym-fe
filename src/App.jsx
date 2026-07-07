import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import DashboardMember from "./pages/member/DashboardMember";
import KartuDigital from "./pages/member/KartuDigital";
import ProfilMember from "./pages/member/ProfilMember";
import EditProfilMember from "./pages/member/EditProfilMember";
import ProgressMember from "./pages/member/ProgressMember";
import RiwayatMember from "./pages/member/RiwayatMember";
import DataMember from "./pages/admin/DataMember";
import TambahMember from "./pages/admin/TambahMember";
import EditMember from "./pages/admin/EditMember";
import DashboardAdmin from "./pages/admin/DashboardAdmin";
import ScanQR from "./pages/admin/ScanQR";
import ProfilAdmin from "./pages/admin/ProfilAdmin";
import Transaksi from "./pages/admin/Transaksi";
import DashboardTrainer from "./pages/trainer/DashboardTrainer";
import JadwalTrainer from "./pages/trainer/JadwalTrainer";
import MemberTrainer from "./pages/trainer/MemberTrainer";
import ProgressTrainer from "./pages/trainer/ProgressTrainer";
import ProfilTrainer from "./pages/trainer/ProfilTrainer";
import EditProfilTrainer from "./pages/trainer/EditProfilTrainer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/member/dashboard" element={<DashboardMember />} />
        <Route path="/member/kartu" element={<KartuDigital />} />
        <Route path="/member/profil" element={<ProfilMember />} />
        <Route path="/member/profil/edit" element={<EditProfilMember />} />
        <Route path="/member/progress" element={<ProgressMember />} />
        <Route path="/member/riwayat" element={<RiwayatMember />} />
        <Route path="/admin/dashboard" element={<DashboardAdmin />} />
        <Route path="/admin/member" element={<DataMember />} />
        <Route path="/admin/member/tambah" element={<TambahMember />} />
        <Route path="/admin/member/edit/:id" element={<EditMember />} />
        <Route path="/admin/scan" element={<ScanQR />} />
        <Route path="/admin/profil" element={<ProfilAdmin />} />
        <Route path="/admin/transaksi" element={<Transaksi />} />
        <Route path="/trainer/dashboard" element={<DashboardTrainer />} />
        <Route path="/trainer/jadwal" element={<JadwalTrainer />} />
        <Route path="/trainer/member" element={<MemberTrainer />} />
        <Route path="/trainer/progress" element={<ProgressTrainer />} />
        <Route path="/trainer/profil" element={<ProfilTrainer />} />
        <Route path="/trainer/profil/edit" element={<EditProfilTrainer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;