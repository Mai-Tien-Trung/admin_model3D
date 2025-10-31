import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import BarChartOne from "../../components/charts/bar/BarChartOne";

export default function BarChart() {
  return (
    <div>
      <PageMeta
        title="Login Bar Chart"
        description="Bar chart hiển thị số lần đăng nhập theo ngày"
      />
      <PageBreadcrumb pageTitle="Login Bar Chart" />
      <div className="space-y-6">
        <ComponentCard title="Login Per Day">
          <BarChartOne />
        </ComponentCard>
      </div>
    </div>
  );
}
