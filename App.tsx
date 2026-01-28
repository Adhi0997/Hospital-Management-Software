
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PatientRecords from './components/PatientRecords';
import AIConsultant from './components/AIConsultant';
import Appointments from './components/Appointments';
import DoctorManagement from './components/DoctorManagement';
import InventoryManagement from './components/InventoryManagement';
import DoctorDashboard from './components/DoctorDashboard';
import PatientDashboard from './components/PatientDashboard';
import AnalyticsPage from './components/AnalyticsPage';
import AuthPage from './components/AuthPage';
import ProfilePage from './components/ProfilePage';
import { 
  Bell, 
  Search, 
  UserCircle,
  ShieldPlus,
  Database
} from 'lucide-react';

interface UserSession {
  role: 'doctor' | 'patient' | 'admin';
  name: string;
}

const Header = ({ activeTab, user, onProfileClick }: { activeTab: string, user: UserSession | null, onProfileClick: () => void }) => {
  const getTitle = () => {
    switch(activeTab) {
      case 'dashboard': return 'Hospital Command Center';
      case 'doctor-dashboard': return 'Physician Portal';
      case 'patient-dashboard': return 'Patient Health Space';
      case 'ai-assistant': return 'Smart Medical Advisor';
      case 'analytics': return 'Patient Distribution Insights';
      case 'profile': return 'Account Settings';
      default: return activeTab.replace('-', ' ');
    }
  };

  return (
    <header className="h-20 bg-white border-b border-slate-200 sticky top-0 z-10 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-extrabold text-slate-800 capitalize tracking-tight">{getTitle()}</h2>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-indigo-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search global records..." 
            className="pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 w-64 transition-all"
          />
        </div>

        <button className="relative p-2.5 text-slate-500 hover:bg-slate-50 rounded-2xl transition-all">
          <Bell className="w-5 h-5" />
          <span className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-3 pl-6 border-l border-slate-100">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Account</p>
            <p className="text-sm font-black text-slate-800 leading-none">{user?.name || 'Guest'}</p>
          </div>
          <button 
            onClick={onProfileClick}
            className="w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center text-white border border-indigo-700 shadow-xl shadow-indigo-100 transition-transform hover:scale-105 cursor-pointer"
          >
            <UserCircle className="w-7 h-7" />
          </button>
        </div>
      </div>
    </header>
  );
};

const ConnectionScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return p + Math.random() * 15;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 text-white font-inter overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent pointer-events-none"></div>
      
      <div className="relative z-10 flex flex-col items-center max-w-md w-full text-center">
        <div className="bg-indigo-600 p-4 rounded-3xl mb-8 shadow-2xl shadow-indigo-500/20 animate-pulse">
          <ShieldPlus className="w-12 h-12 text-white" />
        </div>
        
        <h1 className="text-3xl font-black tracking-tight mb-2">MedCore Fullstack</h1>
        <p className="text-slate-400 font-medium mb-12">Synchronizing clinical data with secure backend...</p>
        
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mb-4">
          <div 
            className="h-full bg-indigo-500 transition-all duration-300 ease-out shadow-[0_0_15px_rgba(99,102,241,0.5)]" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        <div className="flex justify-between w-full text-[10px] font-black uppercase tracking-widest text-slate-500">
          <span className="flex items-center gap-2">
            <Database className="w-3 h-3 text-indigo-500" />
            PostgreSQL Connection
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>

      <div className="absolute bottom-8 text-[10px] text-slate-600 font-medium tracking-[0.2em] uppercase">
        MedCore Hospital OS v4.2.0 • Secured by AES-256
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [isConnecting, setIsConnecting] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userSession, setUserSession] = useState<UserSession | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  if (isConnecting) {
    return <ConnectionScreen onComplete={() => setIsConnecting(false)} />;
  }

  // Logic to handle login
  const handleLogin = (role: 'doctor' | 'patient') => {
    const session: UserSession = {
      role,
      name: role === 'doctor' ? 'Dr. Sarah Connor' : 'John Doe'
    };
    setUserSession(session);
    setIsAuthenticated(true);
    
    // Auto-navigate based on role
    if (role === 'doctor') setActiveTab('doctor-dashboard');
    else if (role === 'patient') setActiveTab('patient-dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserSession(null);
    setActiveTab('dashboard');
  };

  const handleUpdateProfile = (newName: string) => {
    if (userSession) {
      setUserSession({ ...userSession, name: newName });
    }
  };

  if (!isAuthenticated) {
    return <AuthPage onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'patients':
        return <PatientRecords />;
      case 'ai-assistant':
        return <AIConsultant />;
      case 'appointments':
        return <Appointments />;
      case 'doctors':
        return <DoctorManagement />;
      case 'inventory':
        return <InventoryManagement />;
      case 'doctor-dashboard':
        return <DoctorDashboard onNavigateToAnalytics={() => setActiveTab('analytics')} />;
      case 'patient-dashboard':
        return <PatientDashboard />;
      case 'analytics':
        return <AnalyticsPage onBack={() => setActiveTab('doctor-dashboard')} />;
      case 'profile':
        return <ProfilePage userSession={userSession!} onUpdate={handleUpdateProfile} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-100 font-inter">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      
      <main className="flex-1 overflow-x-hidden pb-12">
        <Header activeTab={activeTab} user={userSession} onProfileClick={() => setActiveTab('profile')} />
        
        <div className="p-8 max-w-[1600px] mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
