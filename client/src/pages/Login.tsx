import { useForm, type SubmitHandler } from "react-hook-form";
import type { z } from "zod";
import { loginSchema } from "../schema/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useLoginMutation } from "@/store/slices/userApi";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setUserInfo } from "@/store/slices/auth";
import { useEffect } from "react";
import type { RootState } from "@/store";

type formInputs = z.infer<typeof loginSchema>;
const Login = () => {
  const [loginMutation, { isLoading }] = useLoginMutation();
  const userInfo = useSelector((state: RootState) => state.auth.userInfo);

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onSubmitHandler: SubmitHandler<formInputs> = async (data) => {
    try {
      const res = await loginMutation(data).unwrap();
      dispatch(setUserInfo(res));
      form.reset();
      toast.success("Login Success.");
      navigate("/");
    } catch (error: any) {
      toast.error(error?.data?.message);
      console.log(error);
    }
  };
  useEffect(() => {
    if (userInfo) {
      navigate("/");
    }
  }, [navigate, userInfo]);

  return (
    <section className="flex h-[70vh] w-full justify-center items-center">
      <div className="w-1/2 border-2 border-gray-200 p-8 rounded-xl">
        <h2 className="font-bold text-center mb-4">FASH.COM</h2>
        <p className="text-sm font-medium text-gray-400 text-center mb-4">
          Enter your Email and Password to login.
        </p>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmitHandler)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="example@gmail.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input placeholder="********" {...field} type="password" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button className="w-full" disabled={isLoading}>
              Login
            </Button>
          </form>
        </Form>
        <p className="text-xs text-center mt-6 font-medium">
          Don't have an account?{" "}
          <Link to="/register" className="underline hover:text-gray-500">
            Register
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Login;
