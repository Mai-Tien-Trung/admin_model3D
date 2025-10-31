import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../ui/table";
import Badge from "../../ui/badge/Badge";
import Button from "../../ui/button/Button";

interface UserAccount {
  userId: number;
  username: string;
  email: string;
  role: number;
  isDeleted: boolean;
  createdAt: string;
}

export default function UserManagementTable() {
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [selectedUser, setSelectedUser] = useState<UserAccount | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // 📡 Fetch all users
  const fetchUsers = async () => {
    try {
      const res = await fetch("https://prm392-api.onrender.com/api/User", {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
          "Content-Type": "application/json",
          accept: "application/json",
        },
      });

      const raw = await res.json();
      const data: UserAccount[] = raw?.$values || [];
      setUsers(data);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  // 📡 Fetch details by ID
  const fetchUserById = async (id: number) => {
    setLoadingDetail(true);
    try {
      const res = await fetch(`https://prm392-api.onrender.com/api/User/${id}`, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
          "Content-Type": "application/json",
          accept: "application/json",
        },
      });

      const data = await res.json();
      setSelectedUser(data);
      setShowModal(true);
    } catch (err) {
      console.error("Error fetching user detail:", err);
    } finally {
      setLoadingDetail(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="px-6 md:px-10 py-4 space-y-6">
      {/* Table */}
      <div className="max-w-6xl mx-auto overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="max-w-full overflow-x-auto">
          <Table>
            <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
              <TableRow>
                <TableCell isHeader className="px-6 py-3 text-left">
                  ID
                </TableCell>
                <TableCell isHeader className="px-6 py-3 text-left">
                  Username
                </TableCell>
                <TableCell isHeader className="px-6 py-3 text-left">
                  Email
                </TableCell>
                <TableCell isHeader className="px-6 py-3 text-left">
                  Role
                </TableCell>
                <TableCell isHeader className="px-6 py-3 text-left">
                  Actions
                </TableCell>
              </TableRow>
            </TableHeader>

            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {loading ? (
                <TableRow>
                  <TableCell
                    {...({ colSpan: 5 } as any)}
                    className="text-center py-6"
                  >
                    Loading...
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user) => (
                  <TableRow key={user.userId}>
                    <TableCell className="px-6 py-3">{user.userId}</TableCell>
                    <TableCell className="px-6 py-3">{user.username}</TableCell>
                    <TableCell className="px-6 py-3">{user.email}</TableCell>
                    <TableCell className="px-6 py-3">
                      <Badge
                        color={user.role === 2 ? "success" : "info"}
                        variant="light"
                      >
                        {user.role === 2 ? "Admin" : "Customer"}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-6 py-3">
                      <Button
                        size="sm"
                        onClick={() => fetchUserById(user.userId)}
                      >
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Popup Modal */}
      {showModal && selectedUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 w-full max-w-md mx-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              ✕
            </button>

            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white/90">
              User Details
            </h3>

            {loadingDetail ? (
              <p className="text-gray-500">Loading details...</p>
            ) : (
              <div className="space-y-3 text-sm">
                <div>
                  <strong>ID:</strong> {selectedUser.userId}
                </div>
                <div>
                  <strong>Username:</strong> {selectedUser.username}
                </div>
                <div>
                  <strong>Email:</strong> {selectedUser.email}
                </div>
                <div>
                  <strong>Role:</strong>{" "}
                  <Badge
                    color={selectedUser.role === 2 ? "success" : "info"}
                    variant="light"
                  >
                    {selectedUser.role === 2 ? "Admin" : "Customer"}
                  </Badge>
                </div>
                <div>
                  <strong>Status:</strong>{" "}
                  {selectedUser.isDeleted ? (
                    <Badge color="error" variant="light">
                      Deleted
                    </Badge>
                  ) : (
                    <Badge color="success" variant="light">
                      Active
                    </Badge>
                  )}
                </div>
                <div>
                  <strong>Created At:</strong>{" "}
                  {new Date(selectedUser.createdAt).toLocaleString()}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
