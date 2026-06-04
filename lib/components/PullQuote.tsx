interface PullQuoteProps {
  text: string;
  attribution: string;
}

export default function PullQuote({ text, attribution }: PullQuoteProps) {
  return (
    <div className="my-8 pl-6 border-l-4 border-amber-600">
      <blockquote className="text-2xl md:text-3xl font-serif italic leading-snug text-gray-900">
        &ldquo;{text}&rdquo;
      </blockquote>
      <cite className="block mt-3 text-sm font-sans text-gray-500 not-italic">
        — {attribution}
      </cite>
    </div>
  );
}
