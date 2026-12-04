import Link from 'next/link';
import { BrandLogo } from '@/components/ui/brand-logo';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/40 to-slate-100 px-4 py-10">
      <Link href="/" className="mb-7">
        <BrandLogo layout="stacked" size="md" />
      </Link>
      <div className="w-full max-w-2xl">{children}</div>
    </div>
  );
}
