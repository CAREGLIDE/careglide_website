/** Re-mounts on every navigation, so each page fades in. */
export default function SiteTemplate({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="animate-page-enter">{children}</div>;
}
