import { auth0 } from "@/lib/auth0";
import LoginButton from "@/components/LoginButton";
import LogoutButton from "@/components/LogoutButton";
import Profile from "@/components/Profile";
import Dashboard from "@/app/Dashboard/page"
import Login from "@/app/Login/page"

export default async function Home() {
  const session = await auth0.getSession();
  const user = session?.user;

 return (
    <div className="app-container">
    
        
        <div className="action-card">
          {user ? (
            <div className="logged-in-section">
              
              <Dashboard />
              
              
            </div>
           
          ) : (
            <>
             
              <Login />
            </>
            
          )}
        </div>
      </div>
  
  );
 
}
  