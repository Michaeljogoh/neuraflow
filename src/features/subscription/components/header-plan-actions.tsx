"use client";

import { StarIcon } from "lucide-react";
import { ColoredBadge } from "@/components/colored-badge";
import { Button } from "@/components/ui/button";
import { startProCheckout } from "@/features/subscription/polar-actions";
import { useHasActiveSubscription } from "@/features/subscription/use-subscription";

function HeaderPlanActionsSkeleton() {
  return <div className="h-8 w-28 animate-pulse rounded-full bg-muted sm:w-36" />;
}

/**
 * Workspace plan + upgrade CTA for the dashboard header. Uses `useQuery`
 * (not Suspense) so the upgrade button stays clickable even while status loads.
 */
export function HeaderPlanActions() {
  const { hasSubscription, isLoading } = useHasActiveSubscription();

  if (isLoading) {
    return <HeaderPlanActionsSkeleton />;
  }

  if (hasSubscription) {
    return (
      <ColoredBadge
        colorKey="Pro plan"
        className="h-8 gap-1.5 rounded-full px-3 text-xs font-semibold"
      >
        <StarIcon className="size-3.5 fill-current" />
        Pro
      </ColoredBadge>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <ColoredBadge
        colorKey="Free plan"
        className="hidden h-8 rounded-full px-3 text-xs font-medium sm:inline-flex"
      >
        Free plan
      </ColoredBadge>
      <Button
        type="button"
        size="sm"
        onClick={() => startProCheckout()}
        className="h-8 gap-1.5 rounded-full bg-linear-to-r from-primary to-primary/80 px-3.5 text-xs font-semibold text-primary-foreground shadow-sm transition-shadow hover:shadow-md hover:shadow-primary/25"
      >
        <StarIcon className="size-3.5 fill-current" />
        <span className="hidden sm:inline">Upgrade to Pro</span>
        <span className="sm:hidden">Upgrade</span>
      </Button>
    </div>
  );
}
