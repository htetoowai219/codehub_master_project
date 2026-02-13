import { Pencil } from "lucide-react";

export default function DataLine({
  label,
  value,
  onEdit,
}: {
  label: string;
  value: string;
  onEdit: () => void;
}) {
  return (
    <div
      onClick={onEdit}
      className="flex items-center justify-between border rounded-2xl px-4 py-3 cursor-pointer hover:bg-muted/40"
    >
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-base font-medium">{value}</p>
      </div>
      <Pencil className="w-4 h-4 text-muted-foreground" />
    </div>
  );
}
