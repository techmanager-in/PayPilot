'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Search, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';

export interface TalentFilterBarProps {
  initialQuery: string;
  initialSkill: string;
  initialAvailability: string;
  initialMinExperience: number;
}

export function TalentFilterBar({
  initialQuery,
  initialSkill,
  initialAvailability,
  initialMinExperience,
}: TalentFilterBarProps) {
  const router = useRouter();
  const [query, setQuery] = React.useState(initialQuery);
  const [skill, setSkill] = React.useState(initialSkill);
  const [availability, setAvailability] = React.useState(initialAvailability);
  const [minExperience, setMinExperience] = React.useState(
    String(initialMinExperience)
  );

  const applyFilters = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (skill.trim()) params.set('skill', skill.trim());
    if (availability && availability !== 'all') {
      params.set('availability', availability);
    }
    if (Number(minExperience) > 0) {
      params.set('minExp', minExperience);
    }
    const qs = params.toString();
    router.push(qs ? `/employer/talent?${qs}` : '/employer/talent');
  };

  const resetFilters = () => {
    setQuery('');
    setSkill('');
    setAvailability('all');
    setMinExperience('0');
    router.push('/employer/talent');
  };

  return (
    <form
      onSubmit={applyFilters}
      className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:grid-cols-2 lg:grid-cols-5"
    >
      <Input
        placeholder="Search name, headline, location..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <Input
        placeholder="Filter by skill (e.g. TypeScript)"
        value={skill}
        onChange={(e) => setSkill(e.target.value)}
      />

      <Select
        value={availability}
        onChange={(e) => setAvailability(e.target.value)}
      >
        <option value="all">All Discoverable</option>
        <option value="available">Available Now</option>
        <option value="open_to_offers">Open to Offers</option>
        <option value="hired">Hired</option>
      </Select>

      <Select
        value={minExperience}
        onChange={(e) => setMinExperience(e.target.value)}
      >
        <option value="0">Any Experience</option>
        <option value="1">1+ Years</option>
        <option value="3">3+ Years</option>
        <option value="5">5+ Years</option>
        <option value="8">8+ Years</option>
      </Select>

      <div className="flex gap-2">
        <Button type="submit" className="flex-1">
          <Search className="h-4 w-4" />
          Filter
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={resetFilters}
          aria-label="Reset filters"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
