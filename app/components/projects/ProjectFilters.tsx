import type { ProjectCategory } from "../../data/projects";

export type ProjectFilter = "All" | ProjectCategory;

interface ProjectFiltersProps {
  active: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
}

const filters: ProjectFilter[] = [
  "All",
  "Full-Stack",
  "Security",
  "Automation",
];

export default function ProjectFilters({
  active,
  onChange,
}: ProjectFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const isActive = filter === active;

        return (
          <button
            key={filter}
            type="button"
            onClick={() => onChange(filter)}
            className={`
              rounded-lg
              border
              px-4
              py-2
              font-mono
              text-[10px]
              uppercase
              tracking-[0.14em]
              transition-all
              duration-300
              ${
                isActive
                  ? "border-indigo-400/30 bg-indigo-500/10 text-indigo-300"
                  : "border-zinc-800 bg-zinc-900/30 text-zinc-600 hover:border-zinc-700 hover:text-zinc-300"
              }
            `}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}