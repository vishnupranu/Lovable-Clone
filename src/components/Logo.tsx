import { Link } from "react-router-dom";

export default function Logo({
  className = "",
  withText = true,
  light = false,
}: {
  className?: string;
  withText?: boolean;
  light?: boolean;
}) {
  return (
    <Link to="/" aria-label="Go to homepage" className={`flex items-center gap-2 ${className}`}>
      <span className="inline-block h-6 w-6 rounded-[7px] gradient-blob" />
      {withText && (
        <span className={`text-[19px] font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>
          Lovable
        </span>
      )}
    </Link>
  );
}
