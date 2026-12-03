'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Building2, Upload } from 'lucide-react';
import {
  updateCompanyProfileAction,
  uploadCompanyLogoAction,
} from '@/actions/employer.actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { toast } from '@/components/ui/toaster';
import { companySizes } from '@/validations/employer.schema';
import type { EmployerProfileDTO } from '@/types/domain.types';

export interface CompanyFormProps {
  company: EmployerProfileDTO;
  initialLogoUrl: string | null;
}

export function CompanyForm({ company, initialLogoUrl }: CompanyFormProps) {
  const router = useRouter();
  const [companyName, setCompanyName] = React.useState(company.company_name);
  const [contactName, setContactName] = React.useState(company.contact_name);
  const [websiteUrl, setWebsiteUrl] = React.useState(company.website_url ?? '');
  const [industry, setIndustry] = React.useState(company.industry ?? '');
  const [companySize, setCompanySize] = React.useState(
    company.company_size ?? ''
  );
  const [location, setLocation] = React.useState(company.location ?? '');
  const [logoUrl, setLogoUrl] = React.useState<string | null>(initialLogoUrl);

  const [isSaving, startSaving] = React.useTransition();
  const [isUploading, startUploading] = React.useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startSaving(async () => {
      const result = await updateCompanyProfileAction({
        company_name: companyName,
        contact_name: contactName,
        website_url: websiteUrl,
        industry,
        company_size: companySize,
        location,
      });

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success('Company profile updated.');
      router.refresh();
    });
  };

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    startUploading(async () => {
      const result = await uploadCompanyLogoAction(formData);
      if (!result.success) {
        toast.error(result.error);
        return;
      }

      setLogoUrl(result.data.signedUrl);
      toast.success('Company logo updated.');
      router.refresh();
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle>Company Information</CardTitle>
              <CardDescription>
                This profile is shown to candidates when you send hiring offers.
              </CardDescription>
            </div>
            <Badge variant={company.is_verified ? 'success' : 'secondary'}>
              {company.is_verified
                ? 'Verified Employer'
                : 'Pending Verification'}
            </Badge>
          </div>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="company_name"
                  className="block text-sm font-medium text-slate-700"
                >
                  Company Name
                </label>
                <Input
                  id="company_name"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact_name"
                  className="block text-sm font-medium text-slate-700"
                >
                  Hiring Contact Name
                </label>
                <Input
                  id="contact_name"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="industry"
                  className="block text-sm font-medium text-slate-700"
                >
                  Industry
                </label>
                <Input
                  id="industry"
                  placeholder="Fintech, SaaS, Healthcare..."
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="company_size"
                  className="block text-sm font-medium text-slate-700"
                >
                  Company Size
                </label>
                <Select
                  id="company_size"
                  value={companySize}
                  onChange={(e) => setCompanySize(e.target.value)}
                >
                  <option value="">Select headcount</option>
                  {companySizes.map((size) => (
                    <option key={size} value={size}>
                      {size} employees
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="location"
                  className="block text-sm font-medium text-slate-700"
                >
                  Headquarters / Location
                </label>
                <Input
                  id="location"
                  placeholder="Mumbai, India"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="website_url"
                  className="block text-sm font-medium text-slate-700"
                >
                  Website URL
                </label>
                <Input
                  id="website_url"
                  type="url"
                  placeholder="https://company.com"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button type="submit" isLoading={isSaving}>
                Save Company Settings
              </Button>
            </div>
          </CardContent>
        </form>
      </Card>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle>Company Logo</CardTitle>
          <CardDescription>
            Stored privately in the avatars bucket (PNG, JPEG, WebP up to 2 MB).
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            {logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoUrl}
                alt={`${companyName} logo`}
                className="h-full w-full object-cover"
              />
            ) : (
              <Building2 className="h-10 w-10 text-slate-400" />
            )}
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs ring-1 ring-slate-300 hover:bg-slate-50">
            <Upload className="h-3.5 w-3.5" />
            <span>{isUploading ? 'Uploading...' : 'Upload Logo'}</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="sr-only"
              disabled={isUploading}
              onChange={handleLogoUpload}
            />
          </label>
        </CardContent>
      </Card>
    </div>
  );
}
