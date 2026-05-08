import { Suspense } from "react";
import Loading from "../ui/Loading";
import Header from "../Header";
import { Outlet } from "react-router-dom";
import Footer from "../Footer";

const AppLayout = () => {
  return (
    <div className="flex flex-col min-h-screen"> 
      <Header />
      <main className="flex grow">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;