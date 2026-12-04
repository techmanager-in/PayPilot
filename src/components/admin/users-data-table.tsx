'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Eye,
  ExternalLink,
  FileText,
  Mail,
  Phone,
  RotateCcw,
  Search,
} from 'lucide-react';
import { getSignedResumeUrlAction } from '@/actions/employee.actions';
import { StatusToggle } from '@/components/admin/status-toggle';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { toast } from '@/components/ui/toaster';
import {
  formatAvailability,
  formatCurrency,
  formatDate,
} from '@/lib/utils/format';
import type {
  EmployeeWithProfileDTO,
  EmployerWithProfileDTO,
} from '@/types/domain.types';

const DEFAULT_INDUSTRIES = [
  'IT & Software',
  'Finance & Accounting',
  'Healthcare & Pharma',
  'Manufacturing & Engineering',
  'Sales & Marketing',
  'Operations & Supply Chain',
  'Human Resources',
  'Retail & E-Commerce',
  'Education & Training',
  'Other',
];

type UsersTableProps =
  | {
      mode: 'employee';
      rows: EmployeeWithProfileDTO[];
      initialQuery?: string;
      initialIndustry?: string;
      initialMinExp?: string;
      initialMaxExp?: string;
      initialMinAge?: string;
      initialMaxAge?: string;
      initialMaxSalary?: string;
    }
  | {
      mode: 'employer';
      rows: EmployerWithProfileDTO[];
    };

export function UsersDataTable(props: UsersTableProps) {
  if (props.mode === 'employee') {
    return <EmployeeDirectoryTable {...props} />;
  }
  return <EmployerDirectoryTable rows={props.rows} />;
}

function EmployeeDirectoryTable({
  rows,
  initialQuery = '',
  initialIndustry = 'all',
  initialMinExp = '',
  initialMaxExp = '',
  initialMinAge = '',
  initialMaxAge = '',
  initialMaxSalary = '',
}: Extract<UsersTableProps, { mode: 'employee' }>) {
  const [search, setSearch] = React.useState(initialQuery);
  const [industryFilter, setIndustryFilter] = React.useState(initialIndustry);
  const [minExp, setMinExp] = React.useState(initialMinExp);
  const [maxExp, setMaxExp] = React.useState(initialMaxExp);
  const [minAge, setMinAge] = React.useState(initialMinAge);
  const [maxAge, setMaxAge] = React.useState(initialMaxAge);
  const [maxSalary, setMaxSalary] = React.useState(initialMaxSalary);
  const [availabilityFilter, setAvailabilityFilter] = React.useState('all');
  const [statusFilter, setStatusFilter] = React.useState<
    'all' | 'active' | 'suspended'
  >('all');

  const [selectedCandidate, setSelectedCandidate] =
    React.useState<EmployeeWithProfileDTO | null>(null);
  const [signedResumeUrl, setSignedResumeUrl] = React.useState<string | null>(
    null
  );
  const [loadingResume, setLoadingResume] = React.useState(false);

  const industryOptions = React.useMemo(() => {
    const set = new Set<string>(DEFAULT_INDUSTRIES);
    for (const row of rows) {
      if (row.industry && row.industry.trim()) {
        set.add(row.industry.trim());
      }
    }
    return Array.from(set);
  }, [rows]);

  const query = search.trim().toLowerCase();

  const filtered = rows.filter((row) => {
    const accountStatus = row.profiles?.account_status ?? 'active';
    if (statusFilter !== 'all' && accountStatus !== statusFilter) {
      return false;
    }
    if (
      availabilityFilter !== 'all' &&
      row.availability_status !== availabilityFilter
    ) {
      return false;
    }
    if (industryFilter !== 'all') {
      const rowInd = (row.industry ?? '').toLowerCase();
      if (
        !rowInd.includes(industryFilter.toLowerCase()) &&
        !industryFilter.toLowerCase().includes(rowInd)
      ) {
        return false;
      }
    }
    if (minExp !== '' && row.experience_years < Number(minExp)) {
      return false;
    }
    if (maxExp !== '' && row.experience_years > Number(maxExp)) {
      return false;
    }
    if (minAge !== '' && (row.age === null || row.age < Number(minAge))) {
      return false;
    }
    if (maxAge !== '' && (row.age === null || row.age > Number(maxAge))) {
      return false;
    }
    if (
      maxSalary !== '' &&
      row.expected_salary !== null &&
      row.expected_salary > Number(maxSalary)
    ) {
      return false;
    }
    if (maxSalary !== '' && row.expected_salary === null) {
      return false;
    }

    if (!query) return true;
    return (
      row.full_name.toLowerCase().includes(query) ||
      (row.profiles?.email ?? '').toLowerCase().includes(query) ||
      (row.phone ?? '').toLowerCase().includes(query) ||
      (row.industry ?? '').toLowerCase().includes(query) ||
      (row.past_experience ?? '').toLowerCase().includes(query) ||
      (row.headline ?? '').toLowerCase().includes(query) ||
      (row.location ?? '').toLowerCase().includes(query) ||
      row.skills.some((s) => s.toLowerCase().includes(query))
    );
  });

  const resetFilters = () => {
    setSearch('');
    setIndustryFilter('all');
    setMinExp('');
    setMaxExp('');
    setMinAge('');
    setMaxAge('');
    setMaxSalary('');
    setAvailabilityFilter('all');
    setStatusFilter('all');
  };

  const openCandidateModal = async (candidate: EmployeeWithProfileDTO) => {
    setSelectedCandidate(candidate);
    setSignedResumeUrl(null);
    if (candidate.resume_path) {
      setLoadingResume(true);
      const res = await getSignedResumeUrlAction(candidate.id);
      setLoadingResume(false);
      if (res.success) {
        setSignedResumeUrl(res.data.signedUrl);
      } else {
        toast.error(res.error);
      }
    }
  };

  return (
    <div className="space-y-5">
      <search className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Filter Candidates ({filtered.length} of {rows.length})
          </p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={resetFilters}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Filters</span>
          </Button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative sm:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              aria-label="Search candidates"
              className="bg-white pl-9"
              placeholder="Search name, email, phone, skills, past experience..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <Select
            aria-label="Filter by industry"
            className="bg-white"
            value={industryFilter}
            onChange={(e) => setIndustryFilter(e.target.value)}
          >
            <option value="all">All Industries</option>
            {industryOptions.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </Select>

          <Select
            aria-label="Filter by availability"
            className="bg-white"
            value={availabilityFilter}
            onChange={(e) => setAvailabilityFilter(e.target.value)}
          >
            <option value="all">All Availability</option>
            <option value="available">Available Now</option>
            <option value="open_to_offers">Open to Offers</option>
            <option value="hired">Hired</option>
            <option value="unavailable">Unavailable</option>
          </Select>

          <Input
            type="number"
            min={0}
            max={70}
            aria-label="Minimum experience years"
            className="bg-white"
            placeholder="Min Exp (yrs)"
            value={minExp}
            onChange={(e) => setMinExp(e.target.value)}
          />

          <Input
            type="number"
            min={0}
            max={70}
            aria-label="Maximum experience years"
            className="bg-white"
            placeholder="Max Exp (yrs)"
            value={maxExp}
            onChange={(e) => setMaxExp(e.target.value)}
          />

          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              min={16}
              max={100}
              aria-label="Minimum age"
              className="bg-white"
              placeholder="Min Age"
              value={minAge}
              onChange={(e) => setMinAge(e.target.value)}
            />
            <Input
              type="number"
              min={16}
              max={100}
              aria-label="Maximum age"
              className="bg-white"
              placeholder="Max Age"
              value={maxAge}
              onChange={(e) => setMaxAge(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              min={0}
              aria-label="Maximum expected salary"
              className="bg-white"
              placeholder="Max Salary"
              value={maxSalary}
              onChange={(e) => setMaxSalary(e.target.value)}
            />
            <Select
              aria-label="Filter by account status"
              className="bg-white"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value as 'all' | 'active' | 'suspended'
                )
              }
            >
              <option value="all">All Accounts</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
            </Select>
          </div>
        </div>
      </search>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 py-12 text-center text-sm text-slate-500">
          No candidate records match your filter criteria.
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Candidate</TableHead>
              <TableHead>Industry</TableHead>
              <TableHead>Exp / Age</TableHead>
              <TableHead>Expected Salary</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
              <TableHead className="text-right">Controls</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((row) => {
              const accountStatus = row.profiles?.account_status ?? 'active';
              return (
                <TableRow key={row.id}>
                  <TableCell>
                    <p className="font-medium text-slate-900">
                      {row.full_name || 'Unnamed'}
                    </p>
                    <p className="text-xs text-slate-500">
                      {row.profiles?.email ?? '—'}
                    </p>
                    {row.phone && (
                      <p className="text-xs text-slate-500">{row.phone}</p>
                    )}
                  </TableCell>
                  <TableCell>
                    <span className="text-xs font-medium text-slate-700">
                      {row.industry || '—'}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="text-xs">
                      <p className="font-medium text-slate-900">
                        {row.experience_years} yrs
                      </p>
                      <p className="text-slate-500">
                        {row.age !== null ? `${row.age} yrs old` : 'Age —'}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs font-medium text-slate-900">
                    {formatCurrency(row.expected_salary, row.currency)}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <Badge variant="outline" className="w-fit text-[11px]">
                        {formatAvailability(row.availability_status)}
                      </Badge>
                      <Badge
                        variant={row.is_verified ? 'success' : 'secondary'}
                        className="w-fit text-[11px]"
                      >
                        {row.is_verified ? 'Verified' : 'Unverified'}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => openCandidateModal(row)}
                        aria-label={`View full profile of ${row.full_name}`}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View</span>
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell>
                    <StatusToggle
                      targetType="employee"
                      targetId={row.id}
                      isVerified={row.is_verified}
                      accountStatus={accountStatus}
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}

      <Dialog
        open={selectedCandidate !== null}
        onClose={() => setSelectedCandidate(null)}
        title={selectedCandidate?.full_name || 'Candidate Details'}
        description={selectedCandidate?.profiles?.email || undefined}
        className="max-w-2xl"
      >
        {selectedCandidate && (
          <div className="space-y-4 text-sm">
            <div className="grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
              <div className="flex items-center gap-2 text-slate-700">
                <Phone className="h-4 w-4 text-slate-400" />
                <span>{selectedCandidate.phone || 'Phone not provided'}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Mail className="h-4 w-4 text-slate-400" />
                <span>{selectedCandidate.profiles?.email || '—'}</span>
              </div>
              <div>
                <span className="text-xs text-slate-500">Industry: </span>
                <span className="font-medium">
                  {selectedCandidate.industry || '—'}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-500">Experience / Age: </span>
                <span className="font-medium">
                  {selectedCandidate.experience_years} yrs &bull;{' '}
                  {selectedCandidate.age !== null
                    ? `${selectedCandidate.age} yrs old`
                    : 'Age —'}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-500">Expected Salary: </span>
                <span className="font-medium">
                  {formatCurrency(
                    selectedCandidate.expected_salary,
                    selectedCandidate.currency
                  )}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-500">Location: </span>
                <span className="font-medium">
                  {selectedCandidate.location || '—'}
                </span>
              </div>
            </div>

            {selectedCandidate.skills.length > 0 && (
              <div>
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Skills
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCandidate.skills.map((skill) => (
                    <Badge key={skill} variant="default">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Past Experience
              </p>
              <p className="whitespace-pre-line rounded-lg border border-slate-200 p-3 text-slate-700">
                {selectedCandidate.past_experience ||
                  selectedCandidate.bio ||
                  'No past experience details provided.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <div>
                {loadingResume ? (
                  <span className="text-xs text-slate-500">
                    Generating CV link...
                  </span>
                ) : signedResumeUrl ? (
                  <a
                    href={signedResumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-[#1D6CE0] hover:bg-blue-100"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Open Uploaded CV</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-xs text-slate-400">
                    No CV uploaded
                  </span>
                )}
              </div>

              <Link
                href={`/admin/messages?recipient=${selectedCandidate.id}&subject=${encodeURIComponent(`People Pilot Opportunity for ${selectedCandidate.full_name}`)}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2B5B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#173b7a]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Message Candidate</span>
              </Link>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}

function EmployerDirectoryTable({ rows }: { rows: EmployerWithProfileDTO[] }) {
  const [search, setSearch] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<
    'all' | 'active' | 'suspended'
  >('all');

  const query = search.trim().toLowerCase();

  const filtered = rows.filter((row) => {
    const accountStatus = row.profiles?.account_status ?? 'active';
    if (statusFilter !== 'all' && accountStatus !== statusFilter) {
      return false;
    }
    if (!query) return true;
    return (
      row.company_name.toLowerCase().includes(query) ||
      row.contact_name.toLowerCase().includes(query) ||
      (row.profiles?.email ?? '').toLowerCase().includes(query) ||
      (row.industry ?? '').toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-4">
      <search className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <Input
            aria-label="Search employers"
            className="pl-9"
            placeholder="Search by company, owner name, email, or industry..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Select
          aria-label="Filter by account status"
          className="sm:w-48"
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as 'all' | 'active' | 'suspended')
          }
        >
          <option value="all">All Statuses</option>
          <option value="active">Active Only</option>
          <option value="suspended">Suspended Only</option>
        </Select>
      </search>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 py-12 text-center text-sm text-slate-500">
          No employer records match your filter.
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead>Owner / Contact</TableHead>
              <TableHead>Industry</TableHead>
              <TableHead>Verification</TableHead>
              <TableHead>Account</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="text-right">Controls</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((row) => {
              const accountStatus = row.profiles?.account_status ?? 'active';
              return (
                <TableRow key={row.id}>
                  <TableCell>
                    <p className="font-medium text-slate-900">
                      {row.company_name || 'Unnamed Company'}
                    </p>
                    <p className="text-xs text-slate-500">
                      {row.profiles?.email ?? '—'}
                    </p>
                  </TableCell>
                  <TableCell>{row.contact_name || '—'}</TableCell>
                  <TableCell>{row.industry || '—'}</TableCell>
                  <TableCell>
                    <Badge variant={row.is_verified ? 'success' : 'secondary'}>
                      {row.is_verified ? 'Verified' : 'Unverified'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        accountStatus === 'active' ? 'default' : 'destructive'
                      }
                    >
                      {accountStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-slate-500">
                    {formatDate(row.created_at)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/messages?recipient=${row.id}`}
                        className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                      >
                        Message
                      </Link>
                      <StatusToggle
                        targetType="employer"
                        targetId={row.id}
                        isVerified={row.is_verified}
                        accountStatus={accountStatus}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
