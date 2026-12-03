import Link from 'next/link';
import { ArrowRight, Briefcase, MapPin, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { formatAvailability, formatCurrency } from '@/lib/utils/format';
import type { EmployeeProfileDTO } from '@/types/domain.types';

export interface TalentCardProps {
  employee: EmployeeProfileDTO;
}

export function TalentCard({ employee }: TalentCardProps) {
  const badgeVariant =
    employee.availability_status === 'available'
      ? 'success'
      : employee.availability_status === 'open_to_offers'
        ? 'default'
        : 'secondary';

  return (
    <Card className="flex flex-col justify-between transition-shadow hover:shadow-md">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5">
              <CardTitle className="text-base">
                {employee.full_name || 'Unnamed Professional'}
              </CardTitle>
              {employee.is_verified && (
                <ShieldCheck
                  className="h-4 w-4 text-emerald-600"
                  aria-label="Verified Talent"
                />
              )}
            </div>
            <CardDescription className="mt-1 line-clamp-2">
              {employee.headline || 'Open to new opportunities'}
            </CardDescription>
          </div>
          <Badge variant={badgeVariant}>
            {formatAvailability(employee.availability_status)}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1">
            <Briefcase className="h-3.5 w-3.5 text-slate-400" />
            {employee.experience_years} yrs exp
          </span>
          {employee.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              {employee.location}
            </span>
          )}
        </div>

        <p className="text-sm font-semibold text-slate-900">
          {employee.expected_salary !== null
            ? `${formatCurrency(employee.expected_salary, employee.currency)} / yr expected`
            : 'Compensation negotiable'}
        </p>

        {employee.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {employee.skills.slice(0, 5).map((skill) => (
              <Badge key={skill} variant="outline" className="text-[11px]">
                {skill}
              </Badge>
            ))}
            {employee.skills.length > 5 && (
              <Badge variant="secondary" className="text-[11px]">
                +{employee.skills.length - 5}
              </Badge>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter className="border-t border-slate-100 pt-4">
        <Link
          href={`/employer/talent/${employee.id}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
        >
          <span>View Profile &amp; Hire</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardFooter>
    </Card>
  );
}
