import type { ActiveField } from "@/pages/EditInfo";
import { X } from "lucide-react";
import EditPasswordForm from "./profile/EditPasswordForm";
import EditFieldForm from "./profile/EditFieldForm";

export default function EditModal({
  activeField,
  onClose,
}: {
  activeField: ActiveField;
  onClose: () => void;
}) {
  if (!activeField) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-background w-full max-w-sm rounded-2xl shadow-2xl p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold capitalize">
            Edit {activeField}
          </h2>
          <button onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {activeField === "password" ? (
          <EditPasswordForm onSuccess={onClose} />
        ) : (
          <EditFieldForm field={activeField} onSuccess={onClose} />
        )}
      </div>
    </div>
  );
}
