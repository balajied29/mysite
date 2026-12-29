import { brandPaths, type Brand } from "@/lib/brands";

export default function BrandIcon({ name, size = 20 }: { name: Brand; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={brandPaths[name]} />
    </svg>
  );
}
