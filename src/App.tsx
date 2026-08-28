import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './components/HomeScreen';
import { SearchScreen } from './components/SearchScreen';
import { CreateRequestWizard } from './components/CreateRequestWizard';
import { RequestDetailView } from './components/RequestDetailView';
import { MyRequestsScreen } from './components/MyRequestsScreen';
import { AccountScreen } from './components/AccountScreen';
import { LocationModal } from './components/LocationModal';
import { NotificationDrawer } from './components/NotificationDrawer';

const MainLayout: React.FC = () => {
  const { activeTab, subView, isLoadingUser, isLoadingData } = useApp();

  const renderContent = () => {
    if (subView === 'request-detail') {
      return <RequestDetailView />;
    }
    if (subView === 'my-requests') {
      return <MyRequestsScreen />;
    }

    switch (activeTab) {
      case 'home':
        return <HomeScreen />;
      case 'search':
        return <SearchScreen />;
      case 'add':
        return <CreateRequestWizard />;
      case 'account':
        return <AccountScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-900 selection:bg-emerald-500 selection:text-white">
      {/* Top Header Navbar */}
      <Navbar />

      {/* Main Screen Content */}
      <main className="flex-1 w-full">
        {isLoadingUser && isLoadingData ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-3">
            <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-xs font-semibold text-slate-500">Connecting to Dastras Tajikistan...</p>
          </div>
        ) : (
          renderContent()
        )}
      </main>

      {/* Persistent Bottom Bar */}
      <BottomNav />

      {/* Modals & Drawers */}
      <LocationModal />
      <NotificationDrawer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
