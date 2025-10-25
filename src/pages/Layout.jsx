import Login from "@/components/admin/Login";
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Home, Gamepad2, Newspaper, Settings, Users, BarChart3, Shield } from "lucide-react";
import { User } from "@/api/entities";


export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [showLogin, setShowLogin] = React.useState(false);
  const navigate = useNavigate();


  React.useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
    } catch (error) {
      setUser(null);
    }
    setLoading(false);
  };

  const isAdminPage = location.pathname.includes('/admin') || 
    currentPageName === 'Dashboard' || 
    currentPageName === 'GameManager' || 
    currentPageName === 'NewsManager' ||
    currentPageName === 'PlayerManager';

  const publicNavItems = [
    { name: "Home", url: createPageUrl("Home"), icon: Home },
    { name: "News", url: createPageUrl("News"), icon: Newspaper },
  ];

  const adminNavItems = [
    { name: "Dashboard", url: createPageUrl("Dashboard"), icon: BarChart3 },
    { name: "Game Manager", url: createPageUrl("GameManager"), icon: Gamepad2 },
    { name: "News Manager", url: createPageUrl("NewsManager"), icon: Newspaper },
    { name: "Player Manager", url: createPageUrl("PlayerManager"), icon: Users },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  // Show Login component if triggered
  if (showLogin) {
    return (
      <Login
        onLoginSuccess={(loggedInUser) => {
          setUser(loggedInUser);
          setShowLogin(false);
        }}
      />
    );
  }

  // Public Layout
  if (!isAdminPage) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
        <style>{`
          :root {
            --primary: 147 51 234;
            --secondary: 59 130 246;
            --accent: 168 85 247;
            --background: 17 24 39;
            --foreground: 249 250 251;
          }
        `}</style>
        
        <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-gray-900/80 border-b border-purple-500/20">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
              <Link to={createPageUrl("Home")} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Gamepad2 className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  IndieStudio
                </span>
              </Link>
              
              <div className="flex items-center gap-8">
                {publicNavItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.url}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      location.pathname === item.url
                        ? 'bg-purple-500/20 text-purple-300'
                        : 'text-gray-300 hover:text-white hover:bg-purple-500/10'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.name}
                  </Link>
                ))}
                
                {/* {user?.role === 'admin' && (
                  <Link
                    to={createPageUrl("Dashboard")}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white hover:from-purple-700 hover:to-blue-700 transition-all duration-200"
                  >
                    <Shield className="w-4 h-4" />
                    Admin
                  </Link>
                )} */}
                <Link
                    to={createPageUrl("Dashboard")}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white hover:from-purple-700 hover:to-blue-700 transition-all duration-200"
                  >
                    <Shield className="w-4 h-4" />
                    Admin
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="pt-20">
          {children}
        </main>
      </div>
    );
  }

  // Admin Layout
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-16 h-16 text-purple-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Admin Access Required</h1>
          <p className="text-gray-400 mb-6">Please sign in to access the admin dashboard</p>
          <button
            onClick={() => setShowLogin(true)}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  if (user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Access Denied</h1>
          <p className="text-gray-400 mb-6">You don't have admin permissions</p>
          <Link
            to={createPageUrl("Home")}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 inline-block"
          >
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 flex">
      <style>{`
        :root {
          --primary: 147 51 234;
          --secondary: 59 130 246;
          --accent: 168 85 247;
          --background: 17 24 39;
          --foreground: 249 250 251;
        }
      `}</style>
      
      {/* Admin Sidebar */}
      <div className="w-64 bg-gray-800 border-r border-gray-700">
        <div className="p-6 border-b border-gray-700">
          <Link to={createPageUrl("Home")} className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-lg font-bold text-white">Admin Panel</div>
              <div className="text-sm text-gray-400">IndieStudio</div>
            </div>
          </Link>
        </div>
        
        <nav className="p-4">
          <div className="space-y-2">
            {adminNavItems.map((item) => (
              <Link
                key={item.name}
                to={item.url}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  location.pathname === item.url
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            ))}
          </div>
          
          <div className="mt-8 pt-4 border-t border-gray-700">
            <Link
              to={createPageUrl("Home")}
              className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition-all duration-200"
            >
              <Home className="w-5 h-5" />
              Back to Site
            </Link>
          </div>
        </nav>
      </div>

      {/* Admin Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-white">{currentPageName}</h1>
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-400">Welcome, {user.full_name}</div>
              <button
                onClick={() => {
                  setUser(null);
                  navigate("/home");
                }}
                className="px-4 py-2 text-gray-300 hover:text-white transition-colors duration-200"
              >
                Sign Out
              </button>
            </div>
          </div>
        </header>
        
        <main className="flex-1 overflow-auto bg-gray-900">
          {children}
        </main>
      </div>
    </div>
  );
}
