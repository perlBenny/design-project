import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@mantine/core";
import { Hero } from "@/features/home/Hero";

// The home page: "/". Route files stay thin: they only put components together.
export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <Container component="main" size="md">
      <Hero />
    </Container>
  );
}
