import type { UserInfo } from "@/types/UserInfo";
import { apiSlice } from "./api";

interface loginInput {
  email: string;
  password: string;
}

interface registerInput extends loginInput {
  name: string;
}

interface updateProfileInput {
  name?: string;
  email?: string;
  avatarUrl?: string;
}

interface updatePasswordInput {
  oldPassword: string;
  newPassword: string;
}

export interface UserResponse {
  _id: string;
  name: string;
  email: string;
  avatarUrl?: string | null;
  role?: string;
}

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation<UserResponse, registerInput>({
      query: (data: registerInput) => ({
        url: "/register",
        method: "POST",
        body: data,
      }),
    }),
    login: builder.mutation<UserResponse, loginInput>({
      query: (data: loginInput) => ({
        url: "/login",
        method: "POST",
        body: data,
        credentials: "include",
      }),
    }),
    logout: builder.mutation({
      query: () => ({
        url: "/logout",
        method: "POST",
        credentials: "include",
      }),
    }),
    updateProfile: builder.mutation<UserResponse, updateProfileInput>({
      query: (data: updateProfileInput) => ({
        url: "/updateProfile",
        method: "PUT",
        body: data,
        credentials: "include",
      }),
    }),
    updateAvatar: builder.mutation<UserInfo, FormData>({
      query: (formData) => ({
        url: "/updateAvatar",
        method: "PUT",
        body: formData,
        credentials: "include",
      }),
    }),
    updatePassword: builder.mutation<UserResponse, updatePasswordInput>({
      query: (data: updatePasswordInput) => ({
        url: "/updatePassword",
        method: "PUT",
        body: data,
        credentials: "include",
      }),
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useLogoutMutation,
  useUpdateProfileMutation,
  useUpdateAvatarMutation,
  useUpdatePasswordMutation,
} = userApiSlice;
