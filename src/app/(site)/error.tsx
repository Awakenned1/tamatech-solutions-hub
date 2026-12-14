"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <Container className="py-32">
      <p className="font-display text-sm text-azure">Something went wrong</p>
      <h1 className="mt-4 max-w-2xl text-4xl font-semibold">We couldn&apos;t load this page.</h1>
      <p className="mt-4 max-w-xl text-muted">
        Please try again. If the problem continues, email info@tamatech.co.za and we&apos;ll help.
      </p>
      <div className="mt-8 flex gap-3">
        <Button onClick={reset}>Try again</Button>
        <ButtonLink href="/" variant="secondary">
          Home
        </ButtonLink>
      </div>
    </Container>
  );
}
