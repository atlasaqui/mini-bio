export default function MiniBio({ text }) {
  return (
    <div className="mt-6 flex items-start gap-3">
      <span className="mt-[6px] h-2 w-2 flex-shrink-0 rounded-full bg-rose" />
      <p className="font-body text-[13.5px] leading-relaxed text-ink/70">
        {text}
      </p>
    </div>
  );
}
