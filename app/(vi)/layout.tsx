import { RootShell } from "../RootShell";

export default function ViLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="vi">{children}</RootShell>;
}
