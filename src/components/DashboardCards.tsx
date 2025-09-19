// components/DashboardCards.tsx
import { DashboardData } from '@/types';

interface DashboardCardsProps {
  data: DashboardData;
}

export default function DashboardCards({ data }: DashboardCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-primary-500 rounded-md p-3">
              <span className="text-2xl">🎯</span>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-neutral-500 truncate">Total Touchpoints</dt>
                <dd className="flex items-baseline">
                  <div className="text-2xl font-semibold text-neutral-900">{data.totalTouchpoints}</div>
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-green-500 rounded-md p-3">
              <span className="text-2xl">⭐</span>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-neutral-500 truncate">Average Rating</dt>
                <dd className="flex items-baseline">
                  <div className="text-2xl font-semibold text-neutral-900">{data.averageRating}</div>
                  <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                    <span className="text-green-500">▲</span>
                    <span className="sr-only">Increased by</span>
                    0.3
                  </div>
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-primary-500 rounded-md p-3">
              <span className="text-2xl">💬</span>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-neutral-500 truncate">Response Rate</dt>
                <dd className="flex items-baseline">
                  <div className="text-2xl font-semibold text-neutral-900">{data.responseRate}</div>
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}