function explanation(label: string) {
  if (/client trial/i.test(label))
    return "Ready for a supervised evaluation within the documented scope. Customer acceptance and unrestricted production use have not been established.";
  if (/verified local/i.test(label))
    return "Passed the documented checks in the tested local environment. This is not evidence of deployment or reliability on customer systems.";
  if (/alpha/i.test(label))
    return "A working experimental implementation under active evaluation, not a completed commercial product.";
  if (/academic/i.test(label))
    return "University coursework completed within the stated lab or design scope. Findings and personal contributions are described below.";
  return "A functional prototype for development, testing or controlled demonstrations. This label does not establish commercial release.";
}

export function ProjectStatus({ label }: { label: string }) {
  return (
    <div className="max-w-prose text-sm">
      <strong className="text-[var(--accent-primary)]">{label}</strong>
      <p className="mt-1 leading-6 text-[var(--text-secondary)]">{explanation(label)}</p>
    </div>
  );
}
