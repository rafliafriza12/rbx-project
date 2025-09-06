import AppHeader from "@/components/header/app-header";
import AppFooter from "@/components/footer/app-footer";
import { ILayoutProps } from "../types";
const PublicLayout: React.FC<ILayoutProps> = ({ children }) => {
  return (
    <div className=" w-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-screen font-sans text-white">
      <AppHeader />
      <div className="w-full flex gap-10 py-10 flex-col max-w-6xl mx-auto">
        {children}
      </div>
      <AppFooter />
    </div>
  );
};
export default PublicLayout;
