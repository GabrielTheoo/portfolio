import { cn } from "@/lib/utils";

/**
 * The page's centred measure.
 *
 * While the fixed left rail existed, every block simply started after it
 * and a `max-w` was enough: the rail itself supplied the left margin and
 * the composition read as centred. With the rail gone, the same blocks
 * pile up against the left edge of a wide screen and leave a third of it
 * empty. This re-centres them on one shared measure so the whole site
 * sits on a single spine instead of drifting left.
 */
export function Shell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[var(--content-max)]", className)}>
      {children}
    </div>
  );
}
