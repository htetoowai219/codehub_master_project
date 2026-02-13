import { useState, useEffect } from "react";
import { Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUpdateAvatarMutation } from "@/store/slices/userApi";
import { useDispatch, useSelector } from "react-redux";
import { setUserInfo } from "@/store/slices/auth";
import type { RootState } from "@/store";

export default function AvatarUpload() {
  const dispatch = useDispatch();
  const userInfo = useSelector((state: RootState) => state.auth.userInfo);

  const [updateAvatar, { isLoading }] = useUpdateAvatarMutation();

  const [preview, setPreview] = useState<string | null>(
    userInfo?.avatarUrl || null,
  );
  const [file, setFile] = useState<File | null>(null);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;

    const url = URL.createObjectURL(f);
    setPreview(url);
    setFile(f);
  };

  const save = async () => {
    if (!file) return;
    const fd = new FormData();
    fd.append("avatar", file);

    const res = await updateAvatar(fd).unwrap();
    dispatch(setUserInfo(res));
    setPreview(res?.avatarUrl!);
    setFile(null);
  };

  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  return (
    <div className="flex flex-col items-center gap-3">
      <label className="relative cursor-pointer">
        {preview ? (
          <img
            src={preview}
            className="w-24 h-24 rounded-full object-cover border-4 border-primary/20"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center border-4 border-primary/20">
            <Camera className="w-6 h-6 text-gray-600" />
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onChange}
        />
      </label>
      <span>Click Profile Picture to Edit</span>

      {file && (
        <Button onClick={save} disabled={isLoading} className="rounded-2xl">
          {isLoading ? "Saving..." : "Save Avatar"}
        </Button>
      )}
    </div>
  );
}
