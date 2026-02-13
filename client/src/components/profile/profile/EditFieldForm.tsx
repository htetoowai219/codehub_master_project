import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useUpdateProfileMutation } from "@/store/slices/userApi";
import { useDispatch, useSelector } from "react-redux";
import { setUserInfo } from "@/store/slices/auth";
import type { RootState } from "@/store";
import { updateNameSchema, updateEmailSchema } from "@/schema/profile";
import type { z } from "zod";

type Props = {
  field: "name" | "email";
  onSuccess: () => void;
};

export default function EditFieldForm({ field, onSuccess }: Props) {
  const userInfo = useSelector((s: RootState) => s.auth.userInfo);
  const dispatch = useDispatch();
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  const schema = field === "name" ? updateNameSchema : updateEmailSchema;
  type FormValues = z.infer<typeof schema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { [field]: userInfo?.[field] },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    try {
      const res = await updateProfile(data).unwrap();
      dispatch(setUserInfo(res));
      onSuccess();
    } catch (error: any) {
      console.log(error?.data?.message || "Update failed");
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
        <FormField
          control={form.control}
          name={field}
          render={({ field: inputField }) => (
            <FormItem>
              <FormLabel>{field === "name" ? "Username" : "Email"}</FormLabel>
              <FormControl>
                <Input {...inputField} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button className="w-full" disabled={isLoading}>
          Save
        </Button>
      </form>
    </Form>
  );
}
