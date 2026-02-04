interface StatusBadgeProps {
  status: "submitted" | "in-review" | "resolved";
}

const statusConfig = {
  submitted: {
    label: "Submitted",
    labelBn: "জমা দেওয়া হয়েছে",
    className: "bg-status-pending/20 text-amber-700 border-status-pending/30",
  },
  "in-review": {
    label: "In Review",
    labelBn: "পর্যালোচনাধীন",
    className: "bg-status-progress/20 text-clinical border-status-progress/30",
  },
  resolved: {
    label: "Resolved",
    labelBn: "সমাধান হয়েছে",
    className: "bg-status-resolved/20 text-primary border-status-resolved/30",
  },
};

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full 
                  text-sm font-medium border ${config.className}`}
    >
      <span className="w-2 h-2 rounded-full bg-current" />
      <span>{config.label}</span>
    </span>
  );
};

export default StatusBadge;
