import { createFileRoute } from "@tanstack/react-router";
import { PortfolioHome } from "@/components/portfolio-home";

export const Route = createFileRoute("/skills")({ component: SkillsPage });

export function SkillsPage() {
  return <PortfolioHome targetSection="skills" />;
}
