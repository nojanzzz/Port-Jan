import type { Status } from "@/lib/projects";

const cls: Record<Status, string> = {
  built: "status--built",
  deployed: "status--deployed",
  prototype: "status--prototype",
  design: "status--design",
  concept: "status--concept",
  todo: "status--todo",
};

export function StatusBadge({ status, label }: { status: Status; label: string }) {
  return (
    <span className={`status ${cls[status]}`}>
      <span className="visually-hidden">Status: </span>
      {label}
    </span>
  );
}
