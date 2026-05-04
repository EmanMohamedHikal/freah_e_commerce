import Link from "next/link";
import { FaHome, FaChevronRight } from "react-icons/fa";

type Item = {
  label: string;
  href?: string;
};

export default function Breadcrumb({ items }: { items: Item[] }) {
  return (
    <nav className="py-4">
      <div className="container mx-auto px-4">
        <ol className="flex items-center flex-wrap gap-1 text-sm">

          {/* HOME */}
          <li className="flex items-center">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-gray-500 hover:text-green-600"
            >
              <FaHome className="text-xs" />
              Home
            </Link>
            {items.length > 0 && (
              <FaChevronRight className="mx-2 text-gray-400 text-xs" />
            )}
          </li>

          {/* ITEMS */}
          {items.map((item, i) => {
            const last = i === items.length - 1;

            return (
              <li key={i} className="flex items-center">
                {item.href && !last ? (
                  <Link
                    href={item.href}
                    className="text-gray-500 hover:text-green-600"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-gray-900 font-medium">
                    {item.label}
                  </span>
                )}

                {!last && (
                  <FaChevronRight className="mx-2 text-gray-400 text-xs" />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}