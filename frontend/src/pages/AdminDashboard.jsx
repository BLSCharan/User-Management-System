import { useEffect, useState } from "react";
import API from "../api/axios";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const limit = 10;

  useEffect(() => {
    loadUsers();
  }, [page]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/users?page=${page}&limit=${limit}`);
      setUsers(res.data.users);
      setPages(res.data.pages || res.data.totalPages || 1);
    } catch (err) {
      console.error("Failed to load users", err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (id, status) => {
    try {
      if (status === "active") {
        await API.patch(`/users/${id}/deactivate`);
      } else {
        await API.patch(`/users/${id}/activate`);
      }
      loadUsers();
    } catch (err) {
      console.error("Action failed", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Manage user accounts
        </p>

        <div className="bg-white rounded-xl shadow mt-6 overflow-x-auto">
          {loading && (
            <p className="p-4 text-gray-500 text-sm">
              Loading users...
            </p>
          )}

          {!loading && (
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 text-left">Email</th>
                  <th className="p-4 text-left">Name</th>
                  <th className="p-4 text-left">Role</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-left">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {users.map((u) => (
                  <tr key={u._id}>
                    <td className="p-4">{u.email}</td>
                    <td className="p-4">{u.fullName}</td>
                    <td className="p-4">
                      <span className="px-2 py-1 rounded bg-gray-200 text-xs">
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          u.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() =>
                          handleToggle(u._id, u.status)
                        }
                        className="text-blue-600 hover:underline"
                      >
                        {u.status === "active"
                          ? "Deactivate"
                          : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}

                {users.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="p-6 text-center text-gray-500"
                    >
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}

          {/* Pagination */}
          <div className="flex justify-end gap-2 p-4">
            {[...Array(pages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 rounded ${
                  page === i + 1
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
