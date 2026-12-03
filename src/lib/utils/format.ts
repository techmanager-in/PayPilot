import type {
  AvailabilityStatus,
  ContractType,
  HiringStatus,
} from '@/types/domain.types';

export function formatCurrency(
  amount: number | null | undefined,
  currency = 'INR'
): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return 'Not specified';
  }
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString()}`;
  }
}

export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(isoDate));
}

export function formatDateTime(isoDate: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoDate));
}

const AVAILABILITY_LABELS: Record<AvailabilityStatus, string> = {
  available: 'Available Now',
  open_to_offers: 'Open to Offers',
  hired: 'Hired',
  unavailable: 'Unavailable',
};

export function formatAvailability(status: AvailabilityStatus): string {
  return AVAILABILITY_LABELS[status];
}

const CONTRACT_LABELS: Record<ContractType, string> = {
  full_time: 'Full-Time',
  part_time: 'Part-Time',
  contract: 'Contract',
};

export function formatContractType(type: ContractType): string {
  return CONTRACT_LABELS[type];
}

const HIRING_STATUS_LABELS: Record<HiringStatus, string> = {
  pending: 'Pending',
  accepted: 'Accepted',
  rejected: 'Rejected',
  withdrawn: 'Withdrawn',
  completed: 'Completed',
};

export function formatHiringStatus(status: HiringStatus): string {
  return HIRING_STATUS_LABELS[status];
}

export function getHiringStatusBadgeVariant(
  status: HiringStatus
): 'warning' | 'success' | 'destructive' | 'secondary' | 'default' {
  switch (status) {
    case 'pending':
      return 'warning';
    case 'accepted':
      return 'success';
    case 'rejected':
      return 'destructive';
    case 'withdrawn':
      return 'secondary';
    case 'completed':
      return 'default';
  }
}
