import {
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  FilePlus2,
  MessageSquare,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { AdminDashboardMetrics } from '@/types/domain.types';

export interface MetricsGridProps {
  metrics: AdminDashboardMetrics;
}

export function MetricsGrid({ metrics }: MetricsGridProps) {
  const items = [
    {
      label: 'Total Registrations',
      value: metrics.total_employees,
      sub: `${metrics.verified_employees} verified candidates`,
      icon: Users,
      accent: 'text-[#1D6CE0] bg-blue-50',
    },
    {
      label: 'Active Candidates',
      value: metrics.available_employees,
      sub: `${metrics.recent_signups_30d} new signups (30d)`,
      icon: UserCheck,
      accent: 'text-emerald-600 bg-emerald-50',
    },
    {
      label: 'Employer Accounts',
      value: metrics.total_employers,
      sub: `${metrics.verified_employers} verified owners`,
      icon: Building2,
      accent: 'text-indigo-600 bg-indigo-50',
    },
    {
      label: 'Open Requirements',
      value: metrics.open_requirements,
      sub: `${metrics.total_requirements} total posted`,
      icon: FilePlus2,
      accent: 'text-amber-600 bg-amber-50',
    },
    {
      label: 'Messages Sent',
      value: metrics.total_messages,
      sub: 'Platform conversations',
      icon: MessageSquare,
      accent: 'text-sky-600 bg-sky-50',
    },
    {
      label: 'Confirmed Hires',
      value: metrics.accepted_hires,
      sub: `${metrics.total_hiring_requests} total offers`,
      icon: CheckCircle2,
      accent: 'text-emerald-700 bg-emerald-50',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardDescription>{item.label}</CardDescription>
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${item.accent}`}
              >
                <Icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-3xl">{item.value}</CardTitle>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                <BriefcaseBusiness className="h-3.5 w-3.5 text-slate-400" />
                <span>{item.sub}</span>
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
