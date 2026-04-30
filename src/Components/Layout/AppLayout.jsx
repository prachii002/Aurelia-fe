// import { Suspense } from "react"
// import Loading from "../ui/Loading"
// import Header from "../Header"
// import { Outlet } from "react-router-dom"
// import Footer from "../Footer"

// const AppLayout = () => {
//     return(

//         <Header />
//         <Outlet />
//         <Footer />
//     );
// };

// export default AppLayout



// <Suspense fallback ={<Loading />}>
        //     <div className="flex bg-amber-50">
        //         <Header />
        //         <Outlet />
        //         <Footer />
        //     </div>
        // </Suspense>



import { Suspense } from "react";
import Loading from "../ui/Loading";
import Header from "../Header";
import { Outlet } from "react-router-dom";
import Footer from "../Footer";

const AppLayout = () => {
  return (
    <div className="flex flex-col min-h-screen"> 
      <Header />
      <main className="flex-grow">
        {/* Added the missing '>' and closed the Suspense component */}
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;