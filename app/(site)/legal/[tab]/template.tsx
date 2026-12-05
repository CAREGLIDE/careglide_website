/** Re-mounts when the visitor switches documents, so the new one fades in under the switcher. */
export default function LegalTemplate({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="animate-fade-up">{children}</div>;
}
