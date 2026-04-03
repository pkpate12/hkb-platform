'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';
import type { Domain } from '@/lib/logo';

interface Props {
  children: React.ReactNode;
  domain: Domain;
}

export default function SiteShell({ children, domain }: Props) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  return (
    <>
      {!isAdmin && <Navbar domain={domain} />}
      {children}
      {!isAdmin && <Footer domain={domain} />}
    </>
  );
}
