import Link from "next/link";
import {
  Atom,
  BookMarked,
  BookOpen,
  Calculator,
  ChartColumnIncreasing,
  Code2,
  FileSpreadsheet,
  FlaskConical,
  Languages,
  Leaf,
  Microscope,
  Monitor,
  Presentation,
  type LucideIcon,
} from "lucide-react";

const categories: {
  label: string;
  href: string;
  icon: LucideIcon;
  iconClass: string;
}[] = [
  {
    label: "ICT",
    href: "/courses",
    icon: Monitor,
    iconClass: "text-slate-600",
  },
  {
    label: "A/L",
    href: "/courses",
    icon: BookMarked,
    iconClass: "text-[#3b82f6]",
  },
  {
    label: "O/L",
    href: "/courses",
    icon: BookOpen,
    iconClass: "text-[#1e3a2f]",
  },
  {
    label: "Java",
    href: "/courses",
    icon: Code2,
    iconClass: "text-[#e76f00]",
  },
  {
    label: "Physics",
    href: "/courses",
    icon: Atom,
    iconClass: "text-[#f0492e]",
  },
  {
    label: "Chemistry",
    href: "/courses",
    icon: FlaskConical,
    iconClass: "text-[#0ea5e9]",
  },
  {
    label: "Biology",
    href: "/courses",
    icon: Leaf,
    iconClass: "text-[#16a34a]",
  },
  {
    label: "Science",
    href: "/courses",
    icon: Microscope,
    iconClass: "text-[#0284c7]",
  },
  {
    label: "Business",
    href: "/courses",
    icon: ChartColumnIncreasing,
    iconClass: "text-[#f59e0b]",
  },
  {
    label: "Maths",
    href: "/courses",
    icon: Calculator,
    iconClass: "text-[#a855f7]",
  },
  {
    label: "English",
    href: "/courses",
    icon: Languages,
    iconClass: "text-[#6366f1]",
  },
  {
    label: "Excel",
    href: "/courses",
    icon: FileSpreadsheet,
    iconClass: "text-[#217346]",
  },
  {
    label: "PowerPoint",
    href: "/courses",
    icon: Presentation,
    iconClass: "text-[#c43e1c]",
  },
  {
    label: "Python programming",
    href: "/courses",
    icon: Code2,
    iconClass: "text-[#3776ab]",
  },
];

export function BrowseCategories() {
  return (
    <section className="bg-[#efe9dd] py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-left text-2xl font-extrabold tracking-tight text-[#1e293b] sm:text-[1.65rem]">
          Browse by category
        </h2>

        <div className="mt-5 flex flex-wrap items-center justify-start gap-2.5 sm:gap-3">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.label}
                href={category.href}
                className="inline-flex items-center gap-2 rounded-full border border-[#dbe3f0] bg-[#f4f6fb] px-3.5 py-2 text-sm font-medium text-[#334155]/80 transition hover:border-[#c9d4e8] hover:bg-[#eef2f8]"
              >
                <Icon className={`h-4 w-4 ${category.iconClass}`} strokeWidth={1.85} />
                {category.label}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
