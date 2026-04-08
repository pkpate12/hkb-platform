import { PortableText, type PortableTextComponents } from '@portabletext/react';
import type { PortableTextBlock } from '@portabletext/types';

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="font-sans font-normal text-[16px] md:text-[18px] leading-[1.9] text-zinc-300 mb-7">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2 className="font-display font-bold text-[26px] md:text-[30px] leading-tight tracking-[-0.01em] text-hkb-white mt-14 md:mt-18 mb-6">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-display font-bold text-[20px] md:text-[24px] leading-[1.3] tracking-[-0.01em] text-hkb-white mt-12 md:mt-16 mb-5">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="font-sans font-semibold text-[16px] uppercase tracking-widest text-hkb-silver-light mt-10 mb-4">
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="relative my-12 md:my-16 pl-6 md:pl-10 border-l-row border-hkb-silver-dark py-8 md:py-10">
        <p className="font-display font-normal italic text-[20px] md:text-[24px] leading-[1.55] text-hkb-white">
          {children}
        </p>
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="font-sans text-[16px] leading-[1.8] text-hkb-text-body mb-7 pl-5 space-y-2 list-disc marker:text-hkb-silver">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="font-sans text-[16px] leading-[1.8] text-hkb-text-body mb-7 pl-5 space-y-2 list-decimal marker:text-hkb-silver">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-hkb-white">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic text-hkb-white/80">{children}</em>
    ),
    code: ({ children }) => (
      <code className="font-mono text-[14px] text-hkb-silver-light bg-white/5 px-1.5 py-0.5 rounded">
        {children}
      </code>
    ),
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target={value?.href?.startsWith('http') ? '_blank' : undefined}
        rel={value?.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
        className="text-hkb-silver-light underline underline-offset-2 decoration-hkb-silver-dark/40 transition-colors duration-300 hover:decoration-hkb-silver-dark"
      >
        {children}
      </a>
    ),
  },
};

export default function PortableTextBody({ value }: { value: PortableTextBlock[] }) {
  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 pb-0">
      <PortableText value={value} components={components} />
    </div>
  );
}
