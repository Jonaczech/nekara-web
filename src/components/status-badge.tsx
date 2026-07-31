import type { ServerStatus } from "@/lib/types";

export function StatusBadge({
  status,
  maintenance = false,
}: {
  status: ServerStatus;
  maintenance?: boolean;
}) {
  const label = maintenance
    ? "Probíhá údržba"
    : status.online
      ? "Brána je otevřena"
      : "Server je offline";
  return (
    <span
      className={`status-badge ${maintenance ? "maintenance" : status.online ? "" : "offline"}`}
    >
      <span className="status-dot" />
      {label}
    </span>
  );
}
