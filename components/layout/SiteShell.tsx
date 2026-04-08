'use client';

import Navbar from './Navbar';
import Footer from './Footer';
import type { Domain } from '@/lib/logo';

interface Props {
  children: React.ReactNode;
  domain: Domain;
}

export default function SiteShell({ children, domain }: Props) {
  return (
    <>
      <Navbar domain={domain} />
      {children}
      <Footer domain={domain} />
    </>
  );
}
