import ProductsHeader from "@/app/_components/ProductsHeader/ProductsHeader";
import ProfileSidebar from './../_components/ProfileSidebar/ProfileSidebar';

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50/50">

      <ProductsHeader title="My Account" type="account" />

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">

          <ProfileSidebar />

          <main className="flex-1 min-w-0">
            {children}
          </main>

        </div>
      </div>
    </div>
  );
}