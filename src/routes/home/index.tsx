import { createFileRoute, redirect } from "@tanstack/react-router";

// On the WordPress site "/home/" is only the parent of the About and Contact pages.
export const Route = createFileRoute("/home/")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});