import { MainLayout } from "@/components/layout/MainLayout";
import { PromoBanner } from "@/components/dashboard/PromoBanner";
import { QuickLinks } from "@/components/dashboard/QuickLinks";
import { ServiceCategories } from "@/components/dashboard/ServiceCategories";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="w-full max-w-7xl mx-auto space-y-5 sm:space-y-8">
        <PromoBanner />
        <QuickLinks />
        <ServiceCategories />
        <RecentTransactions />
      </div>
    </MainLayout>
  );
}
