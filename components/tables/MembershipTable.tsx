import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";
import Button from "../ui/button/Button";

interface MembershipPackage {
  packageId: number;
  packageName: string;
  description: string;
  price: number;
  durationDays: number;
  modelGenerationLimit: number;
  activeSubscriberCount: number;
  createdAt: string;
}

export default function MembershipTable() {
  const [packages, setPackages] = useState<MembershipPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    packageName: "",
    description: "",
    price: 0,
    durationDays: 0,
    modelGenerationLimit: 0,
  });

  // 📡 Fetch all memberships
  const fetchMemberships = async () => {
    try {
      const res = await fetch("https://prm392-api.onrender.com/api/MembershipPackage", {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
          "Content-Type": "application/json",
          accept: "application/json",
        },
      });

      const raw = await res.json();
      const data: MembershipPackage[] = raw?.$values || raw; // đề phòng API không bọc $values
      setPackages(data);
    } catch (err) {
      console.error("Error fetching memberships:", err);
    } finally {
      setLoading(false);
    }
  };

  // 📩 Handle input change in Add form
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 📤 POST new membership
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("https://prm392-api.onrender.com/api/MembershipPackage", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          packageName: formData.packageName,
          description: formData.description,
          price: Number(formData.price),
          durationDays: Number(formData.durationDays),
          modelGenerationLimit: Number(formData.modelGenerationLimit),
        }),
      });

      if (!res.ok) throw new Error("Failed to create membership");

      setShowAddModal(false);
      setFormData({
        packageName: "",
        description: "",
        price: 0,
        durationDays: 0,
        modelGenerationLimit: 0,
      });
      fetchMemberships(); // refresh list
      alert("Membership package added successfully!");
    } catch (err) {
      console.error("Error adding membership:", err);
      alert("Failed to add package.");
    }
  };

  useEffect(() => {
    fetchMemberships();
  }, []);

  return (
    <div className="px-6 md:px-10 py-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Membership Packages
        </h2>
        <Button onClick={() => setShowAddModal(true)}>Add Package</Button>
      </div>

      {/* Table */}
      <div className="max-w-6xl mx-auto overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="max-w-full overflow-x-auto">
          <Table>
            <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
              <TableRow>
                <TableCell isHeader className="px-6 py-3 text-left">ID</TableCell>
                <TableCell isHeader className="px-6 py-3 text-left">Package Name</TableCell>
                <TableCell isHeader className="px-6 py-3 text-left">Price</TableCell>
                <TableCell isHeader className="px-6 py-3 text-left">Duration</TableCell>
                <TableCell isHeader className="px-6 py-3 text-left">Limit</TableCell>
                <TableCell isHeader className="px-6 py-3 text-left">Subscribers</TableCell>
                <TableCell isHeader className="px-6 py-3 text-left">Created At</TableCell>
              </TableRow>
            </TableHeader>

            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {loading ? (
                <TableRow>
                  <TableCell {...({ colSpan: 7 } as any)} className="text-center py-6">
                    Loading...
                  </TableCell>
                </TableRow>
              ) : (
                packages.map((pkg) => (
                  <TableRow key={pkg.packageId}>
                    <TableCell className="px-6 py-3">{pkg.packageId}</TableCell>
                    <TableCell className="px-6 py-3 font-medium">{pkg.packageName}</TableCell>
                    <TableCell className="px-6 py-3">${pkg.price}</TableCell>
                    <TableCell className="px-6 py-3">{pkg.durationDays} days</TableCell>
                    <TableCell className="px-6 py-3">{pkg.modelGenerationLimit}</TableCell>
                    <TableCell className="px-6 py-3">
                      <Badge color={pkg.activeSubscriberCount > 0 ? "success" : "light"} variant="light">
                        {pkg.activeSubscriberCount}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-6 py-3">
                      {new Date(pkg.createdAt).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Add Package Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 w-full max-w-lg mx-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              ✕
            </button>

            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white/90">
              Add Membership Package
            </h3>

            <form onSubmit={handleAdd} className="space-y-4 text-sm">
              <div>
                <label className="block font-medium mb-1">Package Name</label>
                <input
                  type="text"
                  name="packageName"
                  value={formData.packageName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium mb-1">Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Duration (days)</label>
                  <input
                    type="number"
                    name="durationDays"
                    value={formData.durationDays}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium mb-1">Model Generation Limit</label>
                <input
                  type="number"
                  name="modelGenerationLimit"
                  value={formData.modelGenerationLimit}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
                />
              </div>

              <Button type="submit" className="w-full mt-4">
                Save Package
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
