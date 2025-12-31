import { useEffect, useState } from "react";
import API from "../api/axios";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "" });

  // Password states (correct version)
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch profile
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/users/me");
      setUser(res.data);
      setForm({
        fullName: res.data.fullName,
        email: res.data.email,
      });
    } catch (err) {
      console.error("Failed to load profile", err);
    }
  };

  // 🔹 Update name & email
  const updateProfile = async () => {
    try {
      await API.put("/users/me", form);
      setEditMode(false);
      fetchProfile();
    } catch (err) {
      console.error("Profile update failed", err);
    }
  };

  // 🔹 Change password (CORRECT & WORKING)
  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword) {
      alert("Fill all fields");
      return;
    }

    try {
      setLoading(true);
      await API.put("/users/change-password", {
        currentPassword,
        newPassword,
      });
      alert("Password updated successfully");
      setCurrentPassword("");
      setNewPassword("");
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to update password"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <div className="p-6">Loading profile...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800">
          My Profile
        </h1>

       {/* Account Overview */}
<div className="bg-white rounded-xl shadow p-6 mt-6">
  <h2 className="text-lg font-semibold text-gray-800">
    Account Overview
  </h2>

  <div className="flex items-center gap-4 mt-4">
    <div className="h-14 w-14 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
      {user.fullName.charAt(0)}
    </div>

    <div>
      <p className="font-semibold text-gray-800">
        {user.fullName}
      </p>

      <div className="flex gap-2 mt-2">
        {/* ROLE */}
        <span
          className={`px-3 py-1 text-xs font-medium rounded-full ${
            user.role === "admin"
              ? "bg-purple-100 text-purple-700"
              : "bg-blue-100 text-blue-700"
          }`}
        >
          {user.role === "admin" ? "👑 Admin" : "👤 User"}
        </span>

        {/* STATUS */}
        <span
          className={`px-3 py-1 text-xs font-medium rounded-full ${
            user.status === "active"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {user.status === "active"
            ? "✅ Active"
            : "⛔ Inactive"}
        </span>
      </div>

      <p className="text-xs text-gray-500 mt-1">
        Role & account status are managed by administrators
      </p>
    </div>
  </div>
</div>


        {/* Profile Info */}
        <div className="bg-white rounded-xl shadow p-6 mt-6">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold">Profile Information</h2>
            <button
              onClick={() => setEditMode(!editMode)}
              className="border px-3 py-1 rounded"
            >
              {editMode ? "Cancel" : "Edit"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <input
              disabled={!editMode}
              value={form.fullName}
              onChange={(e) =>
                setForm({ ...form, fullName: e.target.value })
              }
              className="border px-4 py-2 rounded"
            />
            <input
              disabled={!editMode}
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="border px-4 py-2 rounded"
            />
          </div>

          {editMode && (
            <button
              onClick={updateProfile}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Save Changes
            </button>
          )}
        </div>

        {/* Change Password */}
        <div className="bg-white rounded-xl shadow p-6 mt-6">
          <h2 className="font-semibold">Change Password</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <input
              type="password"
              placeholder="Current password"
              value={currentPassword}
              onChange={(e) =>
                setCurrentPassword(e.target.value)
              }
              className="border px-4 py-2 rounded"
            />
            <input
              type="password"
              placeholder="New password"
              value={newPassword}
              onChange={(e) =>
                setNewPassword(e.target.value)
              }
              className="border px-4 py-2 rounded"
            />
            <button
              onClick={handleChangePassword}
              disabled={loading}
              className="bg-blue-600 text-white rounded"
            >
              {loading ? "Updating..." : "Update"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
