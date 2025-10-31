import { useEffect, useState } from "react";
import {
  BoxIconLine,
  GroupIcon,
} from "../../icons";

export default function EcommerceMetrics() {
  const [last30Logins, setLast30Logins] = useState<number>(0);
  const [last30Posts, setLast30Posts] = useState<number>(0);

  const fetchAnalytics = async () => {
    try {
      // Logins 30 ngày
      const res30Logins = await fetch("http://localhost:8080/api/admin/analytics/logins-last-30-days", {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });
      const last30Data = await res30Logins.json();
      let totalLogins = 0;
      if (last30Data && typeof last30Data === "object") {
        totalLogins = Object.values(last30Data as Record<string, number>).reduce(
          (acc: number, val: number) => acc + val,
          0
        );
      }
      setLast30Logins(totalLogins);

      // Posts 30 ngày
      const res30Posts = await fetch("http://localhost:8080/api/community/posts/count-last30days", {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });
      const postsCount = await res30Posts.json();
      setLast30Posts(postsCount);

    } catch (err) {
      console.error("Failed to fetch analytics:", err);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
      {/* Logins - tổng 30 ngày */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <BoxIconLine className="text-gray-800 size-6 dark:text-white/90" />
        </div>
        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Logins (Last 30 Days)
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
              {last30Logins}
            </h4>
          </div>
        </div>
      </div>

      {/* Posts - tổng 30 ngày */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <GroupIcon className="text-gray-800 size-6 dark:text-white/90" />
        </div>
        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Posts (Last 30 Days)
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
              {last30Posts}
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}
