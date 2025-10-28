import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { LoginPage, RegisterPage } from "../pages/auth";
import {
  DashboardPage,
  BiodataPage,
  ProfilePage,
} from "../pages/user";
import {
  AdminDashboardPage,
  BiodataListPage,
  BiodataDetailPage,
  PositionManagementPage,
  StatisticsPage,
} from "../pages/admin";
import { NotFoundPage } from "../pages/NotFoundPage";
import { PrivateRoute } from "./PrivateRoute";
import { AdminRoute } from "./AdminRoute";
import { AuthLayout } from "../layouts/AuthLayout";
import { UserLayout } from "../layouts/UserLayout";
import { AdminLayout } from "../layouts/AdminLayout";
import { diContainer } from "../../di/container";
import { useAuth } from "../hooks/useAuth";
import { useBiodata } from "../hooks/useBiodata";
import { usePosition } from "../hooks/usePosition";
import { useAdmin } from "../hooks/useAdmin";
import { toast } from "react-toastify";

// Wrapper components with hooks
const LoginPageWrapper: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth({
    loginUseCase: diContainer.loginUseCase,
    registerUseCase: diContainer.registerUseCase,
    getProfileUseCase: diContainer.getProfileUseCase,
  });

  const handleLogin = async (email: string, password: string) => {
    try {
      const result = await login(email, password);
      console.log(result);
      // Store user role for admin route checking
      localStorage.setItem("user_role", result.data.user.role);
      toast.success("Login successful!");

      // Redirect based on role
      if (result.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/biodata");
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Login failed");
    }
  };

  return (
    <LoginPage
      onLogin={handleLogin}
      onNavigateToRegister={() => navigate("/register")}
    />
  );
};

const RegisterPageWrapper: React.FC = () => {
  const navigate = useNavigate();
  const { register } = useAuth({
    loginUseCase: diContainer.loginUseCase,
    registerUseCase: diContainer.registerUseCase,
    getProfileUseCase: diContainer.getProfileUseCase,
  });

  const handleRegister = async (userData: any) => {
    try {
      await register(userData);
      toast.success("Registration successful! Please login.");
      navigate("/login");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <RegisterPage
      onRegister={handleRegister}
      onNavigateToLogin={() => navigate("/login")}
    />
  );
};

const BiodataPageWrapper: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth({
    loginUseCase: diContainer.loginUseCase,
    registerUseCase: diContainer.registerUseCase,
    getProfileUseCase: diContainer.getProfileUseCase,
  });

  const { biodata, fetchBiodata, createBiodata, updateBiodata } = useBiodata({
    createBiodataUseCase: diContainer.createBiodataUseCase,
    getBiodataUseCase: diContainer.getBiodataUseCase,
    updateBiodataUseCase: diContainer.updateBiodataUseCase,
    deleteBiodataUseCase: diContainer.deleteBiodataUseCase,
  });

  React.useEffect(() => {
    if (user?.id) {
      fetchBiodata(user.id).catch(() => {});
    }
  }, [user]);

  const handleSubmit = async (biodataData: any) => {
    try {
      if (biodata && biodata.id) {
        // Update existing biodata
        await updateBiodata(biodata.id, biodataData);
        toast.success("Biodata updated successfully!");
      } else {
        // Create new biodata
        await createBiodata(biodataData);
        toast.success("Biodata created successfully!");
      }
      navigate("/biodata");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to save biodata");
    }
  };

  return (
    <BiodataPage
      biodata={biodata}
      onSubmit={handleSubmit}
      onCancel={() => navigate("/dashboard")}
    />
  );
};

const ProfilePageWrapper: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth({
    loginUseCase: diContainer.loginUseCase,
    registerUseCase: diContainer.registerUseCase,
    getProfileUseCase: diContainer.getProfileUseCase,
  });

  return (
    <ProfilePage user={user} onEditProfile={() => navigate("/profile/edit")} />
  );
};

const BiodataListPageWrapper: React.FC = () => {
  const navigate = useNavigate();
  const { biodataList, fetchAllBiodata, deleteBiodataById } = useAdmin({
    getAllBiodataUseCase: diContainer.getAllBiodataUseCase,
    getBiodataByIdUseCase: diContainer.getBiodataByIdUseCase,
    deleteBiodataByIdUseCase: diContainer.deleteBiodataByIdUseCase,
    getStatisticsUseCase: diContainer.getStatisticsUseCase,
  });

  React.useEffect(() => {
    fetchAllBiodata().catch(() => {});
  }, []);

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this biodata?")) {
      try {
        await deleteBiodataById(id);
        toast.success("Biodata deleted successfully!");
      } catch (error: any) {
        toast.error(
          error?.response?.data?.message || "Failed to delete biodata"
        );
      }
    }
  };

  return (
    <BiodataListPage
      biodataList={biodataList}
      onViewDetail={(id) => navigate(`/admin/biodata/${id}`)}
      onDelete={handleDelete}
    />
  );
};

const BiodataDetailPageWrapper: React.FC = () => {
  const navigate = useNavigate();
  const { biodataDetail, fetchBiodataById, deleteBiodataById } = useAdmin({
    getAllBiodataUseCase: diContainer.getAllBiodataUseCase,
    getBiodataByIdUseCase: diContainer.getBiodataByIdUseCase,
    deleteBiodataByIdUseCase: diContainer.deleteBiodataByIdUseCase,
    getStatisticsUseCase: diContainer.getStatisticsUseCase,
  });

  const { updateBiodata } = useBiodata({
    createBiodataUseCase: diContainer.createBiodataUseCase,
    getBiodataUseCase: diContainer.getBiodataUseCase,
    getBiodataByIdUseCase: diContainer.getBiodataByIdUseCase,
    updateBiodataUseCase: diContainer.updateBiodataUseCase,
    deleteBiodataUseCase: diContainer.deleteBiodataUseCase,
  });

  const id = window.location.pathname.split("/").pop();

  React.useEffect(() => {
    if (id) {
      fetchBiodataById(id).catch(() => {});
    }
  }, [id]);

  const handleApprove = async (id: string) => {
    try {
      await updateBiodata(id, { status: 'approved' });
      toast.success("Biodata approved successfully!");
      navigate("/admin/biodata");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Failed to approve biodata"
      );
    }
  };

  const handleReject = async (id: string) => {
    try {
      await updateBiodata(id, { status: 'rejected' });
      toast.success("Biodata rejected successfully!");
      navigate("/admin/biodata");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Failed to reject biodata"
      );
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this biodata?")) {
      try {
        await deleteBiodataById(id);
        toast.success("Biodata deleted successfully!");
        navigate("/admin/biodata");
      } catch (error: any) {
        toast.error(
          error?.response?.data?.message || "Failed to delete biodata"
        );
      }
    }
  };

  return (
    <BiodataDetailPage
      biodata={biodataDetail}
      onApprove={handleApprove}
      onReject={handleReject}
      onDelete={handleDelete}
      onBack={() => navigate("/admin/biodata")}
    />
  );
};

const PositionManagementPageWrapper: React.FC = () => {
  const {
    positions,
    fetchAllPositions,
    createPosition,
    updatePosition,
    deletePosition,
  } = usePosition({
    getAllPositionsUseCase: diContainer.getAllPositionsUseCase,
    createPositionUseCase: diContainer.createPositionUseCase,
    updatePositionUseCase: diContainer.updatePositionUseCase,
    deletePositionUseCase: diContainer.deletePositionUseCase,
  });

  React.useEffect(() => {
    fetchAllPositions().catch(() => {});
  }, []);

  const handleCreate = async (positionData: any) => {
    try {
      await createPosition(positionData);
      toast.success("Position created successfully!");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Failed to create position"
      );
    }
  };

  const handleUpdate = async (id: string, positionData: any) => {
    try {
      await updatePosition(id, positionData);
      toast.success("Position updated successfully!");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Failed to update position"
      );
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this position?")) {
      try {
        await deletePosition(id);
        toast.success("Position deleted successfully!");
      } catch (error: any) {
        toast.error(
          error?.response?.data?.message || "Failed to delete position"
        );
      }
    }
  };

  return (
    <PositionManagementPage
      positions={positions}
      onCreatePosition={handleCreate}
      onUpdatePosition={handleUpdate}
      onDeletePosition={handleDelete}
    />
  );
};

const StatisticsPageWrapper: React.FC = () => {
  const { statistics, fetchStatistics } = useAdmin({
    getAllBiodataUseCase: diContainer.getAllBiodataUseCase,
    getBiodataByIdUseCase: diContainer.getBiodataByIdUseCase,
    deleteBiodataByIdUseCase: diContainer.deleteBiodataByIdUseCase,
    getStatisticsUseCase: diContainer.getStatisticsUseCase,
  });

  React.useEffect(() => {
    fetchStatistics().catch(() => {});
  }, []);

  return (
    <StatisticsPage
      statistics={
        statistics || {
          totalUsers: 0,
          totalBiodata: 0,
          pendingBiodata: 0,
          approvedBiodata: 0,
        }
      }
    />
  );
};

export const AppRouter: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Public routes (Auth Layout) */}
        <Route
          path="/login"
          element={
            <AuthLayout>
              <LoginPageWrapper />
            </AuthLayout>
          }
        />
        <Route
          path="/register"
          element={
            <AuthLayout>
              <RegisterPageWrapper />
            </AuthLayout>
          }
        />

        {/* Redirect from root to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* User routes with PrivateRoute protection */}
        <Route element={<PrivateRoute />}>
          <Route element={<UserLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/biodata" element={<BiodataPageWrapper />} />
            <Route path="/profile" element={<ProfilePageWrapper />} />
          </Route>
        </Route>

        {/* Admin routes with AdminRoute protection */}
        <Route element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="/admin/biodata" element={<BiodataListPageWrapper />} />
            <Route
              path="/admin/biodata/:id"
              element={<BiodataDetailPageWrapper />}
            />
            <Route
              path="/admin/positions"
              element={<PositionManagementPageWrapper />}
            />
            <Route
              path="/admin/statistics"
              element={<StatisticsPageWrapper />}
            />
          </Route>
        </Route>

        {/* 404 route */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
};
