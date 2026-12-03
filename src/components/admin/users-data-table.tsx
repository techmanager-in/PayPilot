'use client';

import * as React from 'react';
import { Search } from 'lucide-react';
import { StatusToggle } from '@/components/admin/status-toggle';
import { Badge } from '@/components/ui/badge';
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
import { formatAvailability, formatDate } from '@/lib/utils/format';
import type {
  EmployeeWithProfileDTO,
  EmployerWithProfileDTO,
} from '@/types/domain.types';

type UsersTableProps =
  | {
      mode: 'employee';
      rows: EmployeeWithProfileDTO[];
    }
  | {
      mode: 'employer';
      rows: EmployerWithProfileDTO[];
    };

export function UsersDataTable(props: UsersTableProps) {
  const [search, setSearch] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<'all' | 'active' | 'suspended'>('all');

  const query = search.trim().toLowerCase();

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <Input
            className="pl-9"
            placeholder={
              props.mode === 'employee'
                ? 'Search by name, email, location, or skill...'
                : 'Search by company, contact, email, or industry...'
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Select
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
      </div>

      {props.mode === 'employee' ? (
        <EmployeeRowsTable
          rows={props.rows}
          query={query}
          statusFilter={statusFilter}
        />
      ) : (
        <EmployerRowsTable
          rows={props.rows}
          query={query}
          statusFilter={statusFilter}
        />
      )}
    </div>
  );
}

function EmployeeRowsTable({
  rows,
  query,
  statusFilter,
}: {
  rows: EmployeeWithProfileDTO[];
  query: string;
  statusFilter: 'all' | 'active' | 'suspended';
}) {
  const filtered = rows.filter((row) => {
    const accountStatus = row.profiles?.account_status ?? 'active';
    if (statusFilter !== 'all' && accountStatus !== statusFilter) {
      return false;
    }
    if (!query) return true;
    return (
      row.full_name.toLowerCase().includes(query) ||
      (row.profiles?.email ?? '').toLowerCase().includes(query) ||
      (row.location ?? '').toLowerCase().includes(query) ||
      row.skills.some((s) => s.toLowerCase().includes(query))
    );
  });

  if (filtered.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 py-12 text-center text-sm text-slate-500">
        No employee records match your filter.
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Employee</TableHead>
          <TableHead>Availability</TableHead>
          <TableHead>Experience</TableHead>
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
                  {row.full_name || 'Unnamed'}
                </p>
                <p className="text-xs text-slate-500">
                  {row.profiles?.email ?? '—'}
                </p>
              </TableCell>
              <TableCell>
                <Badge variant="outline">
                  {formatAvailability(row.availability_status)}
                </Badge>
              </TableCell>
              <TableCell>{row.experience_years} yrs</TableCell>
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
  );
}

function EmployerRowsTable({
  rows,
  query,
  statusFilter,
}: {
  rows: EmployerWithProfileDTO[];
  query: string;
  statusFilter: 'all' | 'active' | 'suspended';
}) {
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

  if (filtered.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 py-12 text-center text-sm text-slate-500">
        No employer records match your filter.
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Company</TableHead>
          <TableHead>Contact</TableHead>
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
                <StatusToggle
                  targetType="employer"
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
  );
}
