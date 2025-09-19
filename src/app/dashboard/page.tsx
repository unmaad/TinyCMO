// app/dashboard/page.tsx
import DashboardCards from '@/components/DashboardCards';
import { dashboardData } from '@/lib/data';

export default function DashboardPage() {
  return (
    <>
      <h1 className="text-2xl font-bold text-neutral-900 mb-6">Marketing Dashboard</h1>
      <div className="space-y-8">
        <DashboardCards data={dashboardData} />
        <div className="bg-white shadow overflow-hidden rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-neutral-200">
            <h3 className="text-lg leading-6 font-medium text-neutral-900">Top Performing Message</h3>
            <p className="mt-1 max-w-2xl text-sm text-neutral-500">Your most engaging content this week</p>
          </div>
          <div className="px-4 py-5 sm:p-6">
            <div className="bg-primary-50 p-4 rounded-md">
              <p className="text-primary-800">{dashboardData.topPerformingMessage}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}