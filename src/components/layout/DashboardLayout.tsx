import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { 
  LayoutDashboard, 
  Building2, 
  CreditCard,
  Calendar,
  Receipt,
  Users,
  Settings,
  LogOut, 
  Menu, 
  X,
  User,
  Bell,
  Search,
  ChevronDown
} from 'lucide-react';
import { cn } from '../../utils/cn';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { currentUser, logout, setRoute, currentRoute } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navigation = [
    { name: 'Overview', icon: LayoutDashboard, route: 'admin' },
    { name: 'Properties', icon: Building2, route: 'admin-properties' },
    { name: 'All Bookings', icon: Calendar, route: 'admin-bookings' },
    { name: 'Transactions', icon: Receipt, route: 'admin-transactions' },
    { name: 'Users', icon: Users, route: 'admin-users' },
  ];

  // Filter navigation based on role (simple version)
  const filteredNav = currentUser?.role === 'admin' 
    ? navigation 
    : [
        { name: 'My Bookings', icon: CreditCard, route: 'pesanan' },
        { name: 'Favorites', icon: Building2, route: 'favorit' },
        { name: 'Settings', icon: Settings, route: 'settings' },
      ];

  const handleLogout = () => {
    logout();
    setRoute('home');
  };

  const handleNavigate = (route: string) => {
    setRoute(route);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center px-6 border-b border-slate-100">
            <div className="flex items-center gap-2 font-bold text-xl text-emerald-600">
              <Building2 className="w-6 h-6" />
              <span>KostApp<span className="text-slate-400 font-normal text-sm ml-1">Enterprise</span></span>
            </div>
            <button 
              className="ml-auto lg:hidden text-slate-400 hover:text-slate-600"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            <div className="mb-6 px-2">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Workspace
              </p>
              {filteredNav.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavigate(item.route)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 group",
                    currentRoute === item.route
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <item.icon className={cn(
                    "w-5 h-5 transition-colors",
                    currentRoute === item.route ? "text-emerald-600" : "text-slate-400 group-hover:text-slate-600"
                  )} />
                  {item.name}
                </button>
              ))}
            </div>
            
            <div className="px-2">
               <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Support
              </p>
               <button
                  onClick={() => handleNavigate('pusat-bantuan')}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200 group"
                >
                  <User className="w-5 h-5 text-slate-400 group-hover:text-slate-600" />
                  Help Center
                </button>
            </div>
          </nav>

          {/* User Profile Footer */}
          <div className="p-4 border-t border-slate-100">
            <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => handleNavigate('settings')}>
              <img 
                src={currentUser?.photo} 
                alt={currentUser?.name} 
                className="w-10 h-10 rounded-full border border-slate-200 object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">{currentUser?.name}</p>
                <p className="text-xs text-slate-500 truncate">{currentUser?.role === 'admin' ? 'Administrator' : 'Tenant'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-h-screen lg:pl-72 transition-all duration-200">
        
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden md:flex items-center text-sm text-slate-500">
              <span className="hover:text-slate-900 cursor-pointer" onClick={() => setRoute('home')}>Home</span>
              <span className="mx-2">/</span>
              <span className="font-medium text-slate-900 capitalize">{currentRoute.replace('-', ' ')}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 w-64 transition-all"
              />
            </div>
            
            <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="relative">
              <button 
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 p-1.5 rounded-full hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all"
              >
                 <img 
                  src={currentUser?.photo} 
                  alt={currentUser?.name} 
                  className="w-8 h-8 rounded-full border border-slate-200 object-cover"
                />
                <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
              </button>

              {userMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-30" 
                    onClick={() => setUserMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-100 py-2 z-40 animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                    <div className="px-4 py-3 border-b border-slate-50">
                      <p className="text-sm font-medium text-slate-900">Signed in as</p>
                      <p className="text-xs text-slate-500 truncate">{currentUser?.contact}</p>
                    </div>
                    <button 
                      onClick={() => { handleNavigate('settings'); setUserMenuOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-emerald-600 flex items-center gap-2"
                    >
                      <Settings className="w-4 h-4" /> Account Settings
                    </button>
                    <div className="my-1 border-t border-slate-50" />
                    <button 
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" /> Sign out
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Main Content Scroll Area */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50/50 p-4 lg:p-8">
          <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
