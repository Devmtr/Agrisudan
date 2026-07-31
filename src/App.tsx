import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import CropsView from './components/CropsView';
import CropDetailsView from './components/CropDetailsView';
import UserCenterView from './components/UserCenterView';
import StaticPagesView from './components/StaticPagesView';
import { Crop } from './types';
import { ArrowUp, Phone, Landmark, AlertCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCrop, setSelectedCrop] = useState<Crop | null>(null);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Sync Dark Mode state with the HTML element class list
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Monitor scroll for the Back to Top button
  useEffect(() => {
    const handleScrollVisibility = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScrollVisibility);
    return () => window.removeEventListener('scroll', handleScrollVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div dir="rtl" className="min-h-screen flex flex-col justify-between bg-zinc-50/50 dark:bg-zinc-950 transition-colors duration-300">
      
      {/* Sticky Header component with theme/language controls */}
      <Header
        activeTab={activeTab === 'crop-details' ? 'crops' : activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedCrop(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8">
        
        {/* Dynamic View rendering depending on activeTab */}
        <div className="transition-all duration-300">
          {activeTab === 'home' && (
            <HomeView
              onNavigateToCrops={() => {
                setActiveTab('crops');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToUsers={() => {
                setActiveTab('users');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectCrop={(crop) => {
                setSelectedCrop(crop);
                setActiveTab('crop-details');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {activeTab === 'crops' && (
            <CropsView
              onSelectCrop={(crop) => {
                setSelectedCrop(crop);
                setActiveTab('crop-details');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {activeTab === 'crop-details' && selectedCrop && (
            <CropDetailsView
              crop={selectedCrop}
              onBack={() => {
                setActiveTab('crops');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectCrop={(crop) => {
                setSelectedCrop(crop);
                setActiveTab('crop-details');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {activeTab === 'users' && <UserCenterView />}

          {activeTab === 'static' && <StaticPagesView />}
        </div>

      </main>

      {/* Footer block containing official copyrights, maps and ministry resources */}
      <Footer 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedCrop(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} 
      />

      {/* Floating Back to Top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3.5 bg-[#F7941E] hover:bg-[#FBB040] text-white rounded-full shadow-lg transition-all z-40 cursor-pointer animate-fade-in hover:scale-110 active:scale-95"
          aria-label="Back to top"
          id="back-to-top-btn"
        >
          <ArrowUp size={20} />
        </button>
      )}

    </div>
  );
}

