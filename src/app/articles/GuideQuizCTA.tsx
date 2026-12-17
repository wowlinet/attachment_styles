import Image from 'next/image';
import Link from 'next/link';

export default function GuideQuizCTA({ showGuides = false }: { showGuides?: boolean }) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-[#ffe9da] via-[#fff5ef] to-[#eee6fa] px-6 py-10 text-center md:px-12 md:py-14 md:text-left">
      <div className="relative z-10 md:w-2/3">
        <h2 className="text-balance font-serif text-3xl leading-tight tracking-[-0.035em] sm:text-4xl">
          {showGuides ? 'Make the insight personal' : 'Turn insight into a clearer next step'}
        </h2>
        <p className="mt-4 max-w-lg leading-relaxed text-[#645d68]">
          Take the free quiz to discover your attachment pattern and find a starting point for healthier relationships.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:justify-start">
          <Link href="/test" className="coral-action">Take the Free Quiz</Link>
          {showGuides && <Link href="/articles" className="font-medium text-[#a34126] hover:underline">Explore more guides</Link>}
        </div>
      </div>
      <Image src="/attachment-profiles.webp" alt="" width={320} height={320}
        className="absolute right-4 bottom-0 hidden w-[32%] mask-b-from-60% md:block" />
    </section>
  );
}
