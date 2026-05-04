import { cookies } from "next/headers";
import { FaPlus } from "react-icons/fa";
import AddAddressTrigger from "./../../_components/AddAddressTrigger/AddAddressTrigger";
import DeleteAddressButton from "./../../_components/DeleteAddressButton/DeleteAddressButton";
import {
  FaLocationDot,
  FaPhone,
  FaCity,
  FaPen,
  FaTrash,
} from "react-icons/fa6";
import { Metadata } from "next";

type Address = {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
};

async function getAddresses(): Promise<Address[]> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return [];

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/addresses", {
    headers: {
      token,
    },
    cache: "no-store",
  });

  if (!res.ok) return [];

  const data = await res.json();

  return data.data || [];
}

export default async function AddressesPage() {
  const addresses = await getAddresses();

  return (
    <main className="flex-1 min-w-0">
      <div>
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">My Addresses</h2>

            <p className="text-gray-500 text-sm mt-1">
              Manage your saved delivery addresses
            </p>
          </div>

          <AddAddressTrigger />
        </div>

        {/* EMPTY */}
        {addresses.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
              <FaLocationDot className="text-3xl text-gray-400" />
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-2">
              No Addresses Yet
            </h3>

            <p className="text-gray-500 mb-6 max-w-sm mx-auto">
              Add your first delivery address to make checkout faster and
              easier.
            </p>

            <AddAddressTrigger />
          </div>
        ) : (
          /*  LIST */

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addresses.map((address) => (
              <div
                key={address._id}
                className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:border-brand-100 transition-all duration-200 group"
              >
                <div className="flex items-start justify-between gap-4">
                  {/* LEFT */}
                  <div className="flex items-start gap-4 flex-1">
                    {/* ICON */}
                    <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center shrink-0 group-hover:bg-green-100 transition-colors">
                      <FaLocationDot className="text-lg text-brand-600" />
                    </div>

                    {/* DATA */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 mb-1">
                        {address.name}
                      </h3>

                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {address.details}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        {/* PHONE */}
                        <span className="flex items-center gap-1.5">
                          <FaPhone className="text-xs" />
                          {address.phone}
                        </span>

                        {/* CITY */}
                        <span className="flex items-center gap-1.5">
                          <FaCity className="text-xs" />
                          {address.city}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex items-center gap-2">
                    {/* EDIT */}
                    <AddAddressTrigger initialData={address} />

                    {/* DELETE */}
                    <DeleteAddressButton id={address._id} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
