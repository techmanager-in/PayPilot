import {
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ShieldCheck,
  UserCheck,
  UserPlus,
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
  const cards = [
    {
      label: 'Total Employees',
      value: metrics.total_employees,
      sub: `${metrics.available_employees} available / open`,
      icon: Users,
    },
    {
      label: 'Verified Employees',
      value: metrics.verified_employees,
      sub: `${metrics.total_employees > 0 ? Math.round((metrics.verified_employees / metrics.total_employees) * 100) : 0}% of talent pool`,
      icon: UserCheck,
    },
    {
      label: 'Total Employers',
      value: metrics.total_employers,
      sub: `${metrics.verified_employers} verified companies`,
      icon: Building2,
    },
    {
      label: 'Verified Employers',
      value: metrics.verified_employers,
      sub: 'Trusted hiring orgs',
      icon: ShieldCheck,
    },
    {
      label: 'Total Hiring Requests',
      value: metrics.total_hiring_requests,
      sub: 'All-time platform offers',
      icon: BriefcaseBusiness,
    },
    {
      label: 'Accepted / Completed Hires',
      value: metrics.accepted_hires,
      sub: 'Confirmed placements',
      icon: CheckCircle2,
    },
    {
      label: 'New Signups (30d)',
      value: metrics.recent_signups_30d,
      sub: 'Across all portals',
      icon: UserPlus,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardDescription>{item.label}</CardDescription>
              <Icon className="h-4 w-4 text-indigo-600" />
            </CardHeader>
            <CardContent>
              <CardTitle className="text-2xl">{item.value}</CardTitle>
              <p className="mt-1 text-xs text-slate-500">{item.sub}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
