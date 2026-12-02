import {
  IconCircleCheck,
  IconCode,
  IconFlask,
  IconPackage,
  IconProgressCheck,
} from "@tabler/icons-react";
import { caseStatusLabel, type CaseStatus } from "@/content/casos";

const icons: Record<CaseStatus, typeof IconCircleCheck> = {
  produccion: IconCircleCheck,
  desarrollo: IconCode,
  qa: IconProgressCheck,
  entregado: IconPackage,
  prototipo: IconFlask,
};

/** Estado de un proyecto sin píldora decorativa (v10.0): ícono + texto limpio. */
export function StatusBadge({ status }: { status: CaseStatus }) {
  const Icon = icons[status];
  return (
    <span className="inline-flex items-center gap-2 text-small font-medium text-ink-700">
      <Icon size={16} stroke={1.5} className="text-accent-600" aria-hidden />
      {caseStatusLabel[status]}
    </span>
  );
}
