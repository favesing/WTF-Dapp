import { useState, useEffect } from "react";

interface SafeHydrateProps {
  children: React.ReactNode;
}

export default function SafeHydrate({ children }: SafeHydrateProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  if(!mounted) return null;
  return <>{children}</>;
}