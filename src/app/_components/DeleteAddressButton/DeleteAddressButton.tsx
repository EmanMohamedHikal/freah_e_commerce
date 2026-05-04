"use client";

import Swal from "sweetalert2";
import { deleteAddress } from "@/app/actions/addressActions";
import { FaTrash } from "react-icons/fa";

export default function DeleteAddressButton({ id }: { id: string }) {
  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      await deleteAddress(id);

      await Swal.fire({
        title: "Deleted!",
        text: "Your address has been removed.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  return (
    <button
      onClick={handleDelete}
      title="Delete address"
      className="w-9 h-9 rounded-lg bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600 flex items-center justify-center transition-colors"
    >
      <FaTrash className="text-sm" />
    </button>
  );
}