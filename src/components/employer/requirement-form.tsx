'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Plus, X } from 'lucide-react';
import { createJobRequirementAction } from '@/actions/requirement.actions';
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

export function RequirementForm() {
  const router = useRouter();
  const [jobTitle, setJobTitle] = React.useState('');
  const [industry, setIndustry] = React.useState('IT & Software');
  const [experienceMin, setExperienceMin] = React.useState('2');
  const [experienceMax, setExperienceMax] = React.useState('5');
  const [ageMin, setAgeMin] = React.useState('');
  const [ageMax, setAgeMax] = React.useState('');
  const [salaryMax, setSalaryMax] = React.useState('');
  const [currency, setCurrency] = React.useState<'INR' | 'USD' | 'EUR' | 'GBP'>(
    'INR'
  );
  const [contractType, setContractType] = React.useState<
    'full_time' | 'part_time' | 'contract'
  >('full_time');
  const [location, setLocation] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [skills, setSkills] = React.useState<string[]>([]);
  const [skillInput, setSkillInput] = React.useState('');
  const [isPending, startTransition] = React.useTransition();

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

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startTransition(async () => {
      const result = await createJobRequirementAction({
        job_title: jobTitle,
        industry,
        experience_min: Number(experienceMin || 0),
        experience_max: experienceMax.trim() === '' ? '' : Number(experienceMax),
        age_min: ageMin.trim() === '' ? '' : Number(ageMin),
        age_max: ageMax.trim() === '' ? '' : Number(ageMax),
        salary_max: salaryMax.trim() === '' ? '' : Number(salaryMax),
        currency,
        contract_type: contractType,
        skills_required: skills,
        location,
        description,
      });

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      if (result.data.matchedCount > 0) {
        toast.success(
          `Requirement posted! Match found (${result.data.matchedCount} candidate${result.data.matchedCount === 1 ? '' : 's'}). We will connect you soon.`
        );
      } else {
        toast.success(
          'Requirement posted successfully! Our team will notify you when a match is found.'
        );
      }

      setJobTitle('');
      setDescription('');
      setSkills([]);
      setSalaryMax('');
      setLocation('');
      router.refresh();
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl text-[#0F2B5B]">
          Post a Requirement
        </CardTitle>
        <CardDescription>
          Tell us what kind of talent you&apos;re looking for. We&apos;ll notify
          you immediately when qualified candidates match.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="req_job_title"
                className="block text-sm font-medium text-slate-700"
              >
                Job Title <span aria-hidden="true">*</span>
              </label>
              <Input
                id="req_job_title"
                name="job_title"
                required
                placeholder="e.g. Senior Python Developer"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="req_industry"
                className="block text-sm font-medium text-slate-700"
              >
                Industry
              </label>
              <Select
                id="req_industry"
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
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div className="space-y-1.5">
              <label
                htmlFor="req_exp_min"
                className="block text-sm font-medium text-slate-700"
              >
                Min Exp (Yrs)
              </label>
              <Input
                id="req_exp_min"
                name="experience_min"
                type="number"
                min={0}
                max={70}
                value={experienceMin}
                onChange={(e) => setExperienceMin(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="req_exp_max"
                className="block text-sm font-medium text-slate-700"
              >
                Max Exp (Yrs)
              </label>
              <Input
                id="req_exp_max"
                name="experience_max"
                type="number"
                min={0}
                max={70}
                value={experienceMax}
                onChange={(e) => setExperienceMax(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="req_age_min"
                className="block text-sm font-medium text-slate-700"
              >
                Min Age
              </label>
              <Input
                id="req_age_min"
                name="age_min"
                type="number"
                min={16}
                max={100}
                placeholder="Any"
                value={ageMin}
                onChange={(e) => setAgeMin(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="req_age_max"
                className="block text-sm font-medium text-slate-700"
              >
                Max Age
              </label>
              <Input
                id="req_age_max"
                name="age_max"
                type="number"
                min={16}
                max={100}
                placeholder="Any"
                value={ageMax}
                onChange={(e) => setAgeMax(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div className="space-y-1.5">
              <label
                htmlFor="req_salary_max"
                className="block text-sm font-medium text-slate-700"
              >
                Max Salary Budget
              </label>
              <Input
                id="req_salary_max"
                name="salary_max"
                type="number"
                min={0}
                placeholder="1200000"
                value={salaryMax}
                onChange={(e) => setSalaryMax(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="req_currency"
                className="block text-sm font-medium text-slate-700"
              >
                Currency
              </label>
              <Select
                id="req_currency"
                name="currency"
                value={currency}
                onChange={(e) =>
                  setCurrency(e.target.value as 'INR' | 'USD' | 'EUR' | 'GBP')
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
                htmlFor="req_contract_type"
                className="block text-sm font-medium text-slate-700"
              >
                Contract Type
              </label>
              <Select
                id="req_contract_type"
                name="contract_type"
                value={contractType}
                onChange={(e) =>
                  setContractType(
                    e.target.value as 'full_time' | 'part_time' | 'contract'
                  )
                }
              >
                <option value="full_time">Full-Time</option>
                <option value="part_time">Part-Time</option>
                <option value="contract">Contract</option>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="req_location"
                className="block text-sm font-medium text-slate-700"
              >
                Location
              </label>
              <Input
                id="req_location"
                name="location"
                placeholder="Remote / Bengaluru"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="req_skill_input"
              className="block text-sm font-medium text-slate-700"
            >
              Skills Required
            </label>
            <div className="flex gap-2">
              <Input
                id="req_skill_input"
                placeholder="e.g. Python, Django, FastAPI"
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
                <span>Add Skill</span>
              </Button>
            </div>
            {skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {skills.map((skill) => (
                  <Badge key={skill} variant="default" className="pr-1.5">
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSkills((prev) => prev.filter((s) => s !== skill))
                      }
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

          <div className="space-y-1.5">
            <label
              htmlFor="req_description"
              className="block text-sm font-medium text-slate-700"
            >
              Additional Details
            </label>
            <Textarea
              id="req_description"
              name="description"
              rows={3}
              placeholder="Share more details about the role, team, shift timings, or expectations..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="flex justify-end">
            <Button
              type="submit"
              className="bg-[#0F2B5B] hover:bg-[#173b7a]"
              isLoading={isPending}
            >
              <span>Post Requirement</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </form>
    </Card>
  );
}
