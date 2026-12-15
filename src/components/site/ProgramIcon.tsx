import { Sprout, Trees, Users } from "lucide-react";
import type { Program } from "@/content/site";

export const ProgramIcon = ({ name, className }: { name: Program["icon"]; className?: string }) => {
  const Icon = name === "trees" ? Trees : name === "users" ? Users : Sprout;
  return <Icon className={className} aria-hidden="true" />;
};
