import { Outlet} from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import { useAuth, AuthProvider } from "../context/AuthContext";
import Loader from "../components/loader/Loader";



function AppLayout() {
  const {isLoading} = useAuth();

  if(isLoading){
    return <div className='home-loader-container'>
      <Loader />
    </div>
  }
  
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>Footer</p>
      </footer>
    </>
  );
}

export default function Root() {
  return (
    <AuthProvider>
      <AppLayout />
    </AuthProvider>
  );
}