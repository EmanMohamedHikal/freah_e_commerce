"use client";

import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { FaPen } from "react-icons/fa6";
import AddAddressModal from "../AddAddressModal/AddAddressModal";

type Address = {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
};

type Props = {
  initialData?: Address;
};

export default function AddAddressTrigger({ initialData }: Props) {
  const [open, setOpen] = useState(false);

  const isEdit = !!initialData;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={
          isEdit
            ? "w-9 h-9 rounded-lg bg-gray-100 text-gray-600 hover:bg-green-100 hover:text-brand-600 flex items-center justify-center transition-colors"
            : "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 text-white font-semibold hover:bg-primary-700 transition shadow-lg"
        }
        title={isEdit ? "Edit address" : "Add address"}
      >
        {isEdit ? <FaPen className="text-sm" /> : <FaPlus className="text-sm" />}
        
        {!isEdit && "Add Address"}
      </button>

      {open && (
        <AddAddressModal
          initialData={initialData}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}