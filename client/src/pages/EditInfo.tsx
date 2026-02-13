import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";

import EditModal from "@/components/profile/EditModal";
import AvatarUpload from "@/components/profile/AvatarUpload";
import DataLine from "@/components/profile/profile/DataLine";

export type ActiveField = "name" | "email" | "password" | null;

export default function EditInfoPage() {
  const navigate = useNavigate();
  const userInfo = useSelector((state: RootState) => state.auth.userInfo);

  const [activeField, setActiveField] = useState<ActiveField>(null);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md rounded-2xl shadow-xl">
        <CardContent className="p-6 space-y-6">
          <AvatarUpload />

          <div className="space-y-4">
            <DataLine
              label="Name"
              value={userInfo?.name || ""}
              onEdit={() => setActiveField("name")}
            />
            <DataLine
              label="Email"
              value={userInfo?.email || ""}
              onEdit={() => setActiveField("email")}
            />
            <DataLine
              label="Password"
              value="********"
              onEdit={() => setActiveField("password")}
            />
          </div>

          <Button
            className="w-full rounded-2xl"
            onClick={() => navigate("/profile")}
          >
            Done
          </Button>
        </CardContent>
      </Card>

      <EditModal
        activeField={activeField}
        onClose={() => setActiveField(null)}
      />
    </div>
  );
}
