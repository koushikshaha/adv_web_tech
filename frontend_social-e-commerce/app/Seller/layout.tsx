import SellerHeader from "@/components/seller/sellerheader";
import SellerNavbar from "@/components/seller/sellernavbar";
import SellerFooter from "@/components/seller/sellerfooter";

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <SellerHeader />
      <SellerNavbar />
      
      {/* Main content fills the remaining space */}
      <main className="flex-grow p-6">{children}</main>
      
      <SellerFooter />
    </div>
  );
}
