import Link from 'next/link';

type FeedbackVote = 'up' | 'down';

const copy: Record<FeedbackVote, { emoji: string; title: string; text: string; prompt: string; subject: string }> = {
  up: {
    emoji: '👍',
    title: 'Glad you liked it.',
    text: 'Thanks for telling me. It helps me decide what to write next.',
    prompt: 'What should I write more about?',
    subject: 'After Work: more of this',
  },
  down: {
    emoji: '👎',
    title: 'Fair enough.',
    text: 'Thanks for being honest. That helps me more than silence.',
    prompt: 'What was missing?',
    subject: 'After Work: what was missing',
  },
};

// The vote itself is the click in the newsletter. This page stores nothing.
export default function AfterWorkFeedbackPage({ vote }: { vote: FeedbackVote }) {
  const { emoji, title, text, prompt, subject } = copy[vote];

  return (
    <main className="flex min-h-svh items-center justify-center bg-[#22211f] px-3 py-10 text-[#24231f] sm:px-6">
      <div className="w-full max-w-[600px] rounded-[18px] bg-[#f6f2ea] px-6 py-14 text-center sm:px-14 sm:py-16">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#61605c]">
          George Valandis · After Work
        </p>
        <div aria-hidden="true" className="mx-auto mt-9 h-0.5 w-14 bg-[#315ad7]" />
        <p aria-hidden="true" className="mt-9 text-5xl leading-none">
          {emoji}
        </p>
        <h1 className="mt-6 font-serif text-[38px] leading-[1.06] tracking-[-0.035em] sm:text-[46px]">{title}</h1>
        <p className="mt-5 font-serif text-lg leading-[1.5] text-[#33312c]">{text}</p>
        <p className="mt-9 font-serif text-lg leading-[1.5] text-[#33312c]">
          {prompt}
          <br />
          <a
            href={`mailto:hello@georgevalandis.com?subject=${encodeURIComponent(subject)}`}
            className="text-[#2457d5] underline underline-offset-[3px]"
          >
            Write me a line. I read everything.
          </a>
        </p>
        <p className="mt-12 text-[13px] text-[#61605c]">
          <Link href="/" className="underline underline-offset-2">
            Website
          </Link>
          {' · '}
          <Link href="/privacy-statement/" className="underline underline-offset-2">
            Privacy Statement
          </Link>
          {' · '}
          <Link href="/imprint/" className="underline underline-offset-2">
            Imprint
          </Link>
        </p>
      </div>
    </main>
  );
}
