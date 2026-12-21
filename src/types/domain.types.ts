export type UserRole = 'employee' | 'employer' | 'admin';
export type PublicSignupRole = 'employee' | 'employer';
export type AccountStatus = 'active' | 'suspended';
export type AvailabilityStatus =
  | 'available'
  | 'open_to_offers'
  | 'hired'
  | 'unavailable';
export type ContractType = 'full_time' | 'part_time' | 'contract';
export type HiringStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'withdrawn'
  | 'completed';
export type RequirementStatus = 'open' | 'matched' | 'closed';

export interface ProfileDTO {
  id: string;
  email: string;
  role: UserRole;
  account_status: AccountStatus;
  created_at: string;
  updated_at: string;
}

export interface EmployeeProfileDTO {
  id: string;
  full_name: string;
  phone: string | null;
  age: number | null;
  industry: string | null;
  past_experience: string | null;
  headline: string | null;
  bio: string | null;
  skills: string[];
  experience_years: number;
  expected_salary: number | null;
  currency: string;
  availability_status: AvailabilityStatus;
  location: string | null;
  resume_path: string | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface EmployerProfileDTO {
  id: string;
  company_name: string;
  contact_name: string;
  website_url: string | null;
  industry: string | null;
  company_size: string | null;
  location: string | null;
  logo_path: string | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface EmployeeWithProfileDTO extends EmployeeProfileDTO {
  profiles: Pick<ProfileDTO, 'email' | 'account_status' | 'created_at'> | null;
}

export interface EmployerWithProfileDTO extends EmployerProfileDTO {
  profiles: Pick<ProfileDTO, 'email' | 'account_status' | 'created_at'> | null;
}

export interface HiringRequestDTO {
  id: string;
  employer_id: string;
  employee_id: string;
  job_title: string;
  contract_type: ContractType;
  offered_compensation: number;
  currency: string;
  message: string | null;
  status: HiringStatus;
  created_at: string;
  updated_at: string;
}

export interface HiringRequestWithPartiesDTO extends HiringRequestDTO {
  employer_profiles: Pick<
    EmployerProfileDTO,
    'id' | 'company_name' | 'contact_name' | 'industry' | 'location' | 'is_verified' | 'logo_path'
  > | null;
  employee_profiles: Pick<
    EmployeeProfileDTO,
    'id' | 'full_name' | 'headline' | 'skills' | 'location' | 'is_verified' | 'availability_status'
  > | null;
}

export interface AdminDashboardMetrics {
  total_employees: number;
  verified_employees: number;
  available_employees: number;
  total_employers: number;
  verified_employers: number;
  total_hiring_requests: number;
  accepted_hires: number;
  recent_signups_30d: number;
  total_requirements: number;
  open_requirements: number;
  total_messages: number;
}

export interface JobRequirementDTO {
  id: string;
  employer_id: string;
  job_title: string;
  industry: string | null;
  experience_min: number;
  experience_max: number | null;
  age_min: number | null;
  age_max: number | null;
  salary_min: number | null;
  salary_max: number | null;
  currency: string;
  contract_type: ContractType;
  skills_required: string[];
  location: string | null;
  description: string | null;
  status: RequirementStatus;
  matched_count: number;
  created_at: string;
  updated_at: string;
}

export interface JobRequirementWithEmployerDTO extends JobRequirementDTO {
  employer_profiles: Pick<
    EmployerProfileDTO,
    'id' | 'company_name' | 'contact_name' | 'industry' | 'location' | 'is_verified'
  > | null;
}

export interface MessageDTO {
  id: string;
  sender_id: string;
  recipient_id: string;
  requirement_id: string | null;
  subject: string;
  body: string;
  is_read: boolean;
  created_at: string;
}

export interface MessageWithProfilesDTO extends MessageDTO {
  sender_profile?: Pick<ProfileDTO, 'id' | 'email' | 'role'> | null;
  recipient_profile?: Pick<ProfileDTO, 'id' | 'email' | 'role'> | null;
}

export interface NotificationDTO {
  id: string;
  user_id: string;
  type: string;
  title: string;
  body: string;
  link_href: string | null;
  related_requirement_id: string | null;
  is_read: boolean;
  created_at: string;
}

export interface AdminAuditLogDTO {
  id: string;
  admin_id: string;
  action: string;
  target_table: string;
  target_id: string;
  metadata: Record<string, unknown>;
  created_at: string;
  admin_profile?: Pick<ProfileDTO, 'email'> | null;
}

export interface EmploymentAgreementDTO {
  id: string;
  employee_id: string;
  employee_name: string;
  father_name: string;
  employee_address: string;
  signature_place: string;
  signature_svg: string;
  agreement_version: string;
  accepted_terms: boolean;
  signed_at: string;
  created_at: string;
  updated_at: string;
}
