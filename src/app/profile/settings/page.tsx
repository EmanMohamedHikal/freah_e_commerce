import { cookies } from "next/headers";
import ChangePasswordForm from "./../../_components/ChangePasswordForm/ChangePasswordForm";
import ProfileForm from "./../../_components/ProfileForm/ProfileForm";
import { Metadata } from "next";

async function getUser() {
  const token = (await cookies()).get("token")?.value;

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/users/getMe",
    {
      headers: { token: token || "" },
      cache: "no-store",
    },
  );

  if (!res.ok) return null;

  const data = await res.json();
  console.log("UPDATE RESPONSE:", data);
  return data.data;
}

export default async function SettingsPage() {
  const user = await getUser();

  return (
    <div className="space-y-6">
      {/*  HEADER */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Account Settings</h2>

        <p className="text-gray-500 text-sm mt-1">
          Update your profile information and change your password
        </p>
      </div>

      {/* PROFILE CARD */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-gray-100">
          <ProfileForm user={user} />
        </div>
      </div>

      {/*  PASSWORD */}
      <ChangePasswordForm />
    </div>
  );
}
