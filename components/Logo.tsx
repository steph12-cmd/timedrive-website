import Image from "next/image";

/** TimeDrive logo. The file lives at /public/logo.png (transparent background). */
export function Logo({ className = "h-10" }: { className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt="TimeDrive"
      width={600}
      height={202}
      priority
      className={`w-auto ${className}`}
    />
  );
}