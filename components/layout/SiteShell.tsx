'use client';

import Navbar from './Navbar';
import Footer from './Footer';
import Tilt3D from '@/components/effects/Tilt3D';
import LogoIntro from '@/components/effects/LogoIntro';
import type { Domain } from '@/lib/logo';

interface Props {
  children: React.ReactNode;
  domain: Domain;
}

export default function SiteShell({ children, domain }: Props) {
  return (
    <>
      <div id="hkb-site">
        <Navbar domain={domain} />
        {children}
        <Footer domain={domain} />
      </div>
      <Tilt3D />
      <LogoIntro />
    </>
  );
}
