'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { ExternalLink, FileText, Plus, Upload, X } from 'lucide-react';
import {
  updateEmployeeProfileAction,
  uploadResumeAction,
} from '@/actions/employee.actions';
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
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/toaster';
import type {
  AvailabilityStatus,
  EmployeeProfileDTO,
} from '@/types/domain.types';

const INDUSTRIES = [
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

export interface ProfileFormProps {
  profile: EmployeeProfileDTO;
  initialResumeUrl: string | null;
}

export function ProfileForm({ profile, initialResumeUrl }: ProfileFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = React.useState(profile.full_name);
  const [phone, setPhone] = React.useState(profile.phone ?? '');
  const [age, setAge] = React.useState(
    profile.age !== null ? String(profile.age) : ''
  );
  const [industry, setIndustry] = React.useState(
    profile.industry ?? 'IT & Software'
  );
  const [pastExperience, setPastExperience] = React.useState(
    profile.past_experience ?? ''
  );
  const [headline, setHeadline] = React.useState(profile.headline ?? '');
  const [bio, setBio] = React.useState(profile.bio ?? '');
  const [skills, setSkills] = React.useState<string[]>(profile.skills);
  const [skillInput, setSkillInput] = React.useState('');
  const [experienceYears, setExperienceYears] = React.useState<number>(
    profile.experience_years
  );
  const [expectedSalary, setExpectedSalary] = React.useState<string>(
    profile.expected_salary !== null ? String(profile.expected_salary) : ''
  );
  const [currency, setCurrency] = React.useState<'INR' | 'USD' | 'EUR' | 'GBP'>(
    (profile.currency as 'INR' | 'USD' | 'EUR' | 'GBP') || 'INR'
  );
  const [availabilityStatus, setAvailabilityStatus] =
    React.useState<AvailabilityStatus>(profile.availability_status);
  const [location, setLocation] = React.useState(profile.location ?? '');
  const [resumeUrl, setResumeUrl] = React.useState<string | null>(
    initialResumeUrl
  );
  const [resumePath, setResumePath] = React.useState<string | null>(
    profile.resume_path
  );

  const [isSaving, startSaving] = React.useTransition();
  const [isUploading, startUploading] = React.useTransition();

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    if (skills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setSkillInput('');
      return;
    }
    if (skills.length >= 25) {
      toast.error('Maximum 25 skills allowed.');
      return;
    }
    setSkills((prev) => [...prev, trimmed]);
    setSkillInput('');
  };

  const removeSkill = (target: string) => {
    setSkills((prev) => prev.filter((item) => item !== target));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startSaving(async () => {
      const result = await updateEmployeeProfileAction({
        full_name: fullName,
        phone,
        age: age.trim() === '' ? '' : Number(age),
        industry,
        past_experience: pastExperience,
        headline,
        bio,
        skills,
        experience_years: experienceYears,
        expected_salary:
          expectedSalary.trim() === '' ? '' : Number(expectedSalary),
        currency,
        availability_status: availabilityStatus,
        location,
      });

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success('Profile updated successfully.');
      router.refresh();
    });
  };

  const handleResumeUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    startUploading(async () => {
      const result = await uploadResumeAction(formData);
      if (!result.success) {
        toast.error(result.error);
        return;
      }

      setResumePath(result.data.resumePath);
      setResumeUrl(result.data.signedUrl);
      toast.success('CV uploaded securely to private storage.');
      router.refresh();
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle>Candidate Profile</CardTitle>
              <CardDescription>
                People Pilot admins and verified employers use these details to
                match you with jobs.
              </CardDescription>
            </div>
            <Badge variant={profile.is_verified ? 'success' : 'secondary'}>
              {profile.is_verified ? 'Verified Talent' : 'Pending Verification'}
            </Badge>
          </div>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="full_name"
                  className="block text-sm font-medium text-slate-700"
                >
                  Full Name
                </label>
                <Input
                  id="full_name"
                  name="full_name"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-slate-700"
                >
                  Phone Number
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="industry"
                  className="block text-sm font-medium text-slate-700"
                >
                  Industry
                </label>
                <Select
                  id="industry"
                  name="industry"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                >
                  {INDUSTRIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="age"
                  className="block text-sm font-medium text-slate-700"
                >
                  Age
                </label>
                <Input
                  id="age"
                  name="age"
                  type="number"
                  min={16}
                  max={100}
                  placeholder="27"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="location"
                  className="block text-sm font-medium text-slate-700"
                >
                  Location
                </label>
                <Input
                  id="location"
                  name="location"
                  placeholder="Bengaluru, India (or Remote)"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="headline"
                className="block text-sm font-medium text-slate-700"
              >
                Professional Headline
              </label>
              <Input
                id="headline"
                name="headline"
                placeholder="Senior Software Developer / Sales Executive"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="past_experience"
                className="block text-sm font-medium text-slate-700"
              >
                Past Experience
              </label>
              <Textarea
                id="past_experience"
                name="past_experience"
                rows={3}
                placeholder="Tell us about your previous companies, roles, and responsibilities..."
                value={pastExperience}
                onChange={(e) => setPastExperience(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="bio"
                className="block text-sm font-medium text-slate-700"
              >
                Summary &amp; Bio
              </label>
              <Textarea
                id="bio"
                name="bio"
                rows={3}
                placeholder="Describe your domain expertise, key projects, and preferred roles..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="skill_input"
                className="block text-sm font-medium text-slate-700"
              >
                Skills ({skills.length}/25)
              </label>
              <div className="flex gap-2">
                <Input
                  id="skill_input"
                  placeholder="e.g. TypeScript, PostgreSQL, React"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                />
                <Button type="button" variant="outline" onClick={addSkill}>
                  <Plus className="h-4 w-4" />
                  <span>Add</span>
                </Button>
              </div>
              {skills.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="default" className="pr-1.5">
                      <span>{skill}</span>
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="rounded-full p-0.5 hover:bg-indigo-200 cursor-pointer"
                        aria-label={`Remove ${skill}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="experience_years"
                  className="block text-sm font-medium text-slate-700"
                >
                  Experience (Years)
                </label>
                <Input
                  id="experience_years"
                  name="experience_years"
                  type="number"
                  min={0}
                  max={70}
                  value={experienceYears}
                  onChange={(e) =>
                    setExperienceYears(Number(e.target.value) || 0)
                  }
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="expected_salary"
                  className="block text-sm font-medium text-slate-700"
                >
                  Expected Salary
                </label>
                <Input
                  id="expected_salary"
                  name="expected_salary"
                  type="number"
                  min={0}
                  placeholder="800000"
                  value={expectedSalary}
                  onChange={(e) => setExpectedSalary(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="currency"
                  className="block text-sm font-medium text-slate-700"
                >
                  Currency
                </label>
                <Select
                  id="currency"
                  name="currency"
                  value={currency}
                  onChange={(e) =>
                    setCurrency(
                      e.target.value as 'INR' | 'USD' | 'EUR' | 'GBP'
                    )
                  }
                >
                  <option value="INR">INR</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="availability_status"
                  className="block text-sm font-medium text-slate-700"
                >
                  Availability
                </label>
                <Select
                  id="availability_status"
                  name="availability_status"
                  value={availabilityStatus}
                  onChange={(e) =>
                    setAvailabilityStatus(e.target.value as AvailabilityStatus)
                  }
                >
                  <option value="available">Available Now</option>
                  <option value="open_to_offers">Open to Offers</option>
                  <option value="hired">Hired</option>
                  <option value="unavailable">Unavailable</option>
                </Select>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button
                type="submit"
                className="bg-[#0F2B5B] hover:bg-[#173b7a]"
                isLoading={isSaving}
              >
                Save Profile Changes
              </Button>
            </div>
          </CardContent>
        </form>
      </Card>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle>Private CV / Resume</CardTitle>
          <CardDescription>
            Stored in an encrypted private bucket and shared only via short-lived
            signed URLs.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center">
            <FileText className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-2 text-sm font-medium text-slate-700">
              {resumePath ? 'CV uploaded' : 'No CV uploaded yet'}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              PDF, DOC, or DOCX up to 5 MB
            </p>

            <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs ring-1 ring-slate-300 hover:bg-slate-50">
              <Upload className="h-3.5 w-3.5" />
              <span>{isUploading ? 'Uploading...' : 'Upload CV'}</span>
              <input
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="sr-only"
                disabled={isUploading}
                onChange={handleResumeUpload}
              />
            </label>
          </div>

          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-xs font-semibold text-[#1D6CE0] hover:bg-blue-100"
            >
              <span>View Current CV (Signed Link)</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
