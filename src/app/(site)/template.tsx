/** Re-mounts on each navigation, giving a subtle page transition. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-fadeIn">{children}</div>;
}
