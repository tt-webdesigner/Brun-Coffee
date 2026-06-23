import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ActiveView } from './types';
import TopNavBar from './components/TopNavBar';
import HomeView from './components/HomeView';
import StoryView from './components/StoryView';
import MenuView from './components/MenuView';
import ContactView from './components/ContactView';
import Footer from './components/Footer';

export default function App() {
  const [currentView, setCurrentView] = useState<ActiveView>('home');

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <HomeView setCurrentView={setCurrentView} />
          </motion.div>
        );
      case 'story':
        return (
          <motion.div
            key="story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <StoryView />
          </motion.div>
        );
      case 'menu':
        return (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <MenuView />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div
            key="contact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ContactView />
          </motion.div>
        );
      default:
        return <HomeView setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col selection:bg-secondary-container selection:text-on-secondary-container antialiased">
      {/* Fixed Header & Navigation */}
      <TopNavBar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
      />

      {/* Main View Router */}
      <main className="flex-grow flex flex-col">
        <AnimatePresence mode="wait">
          {renderView()}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer setCurrentView={setCurrentView} />
    </div>
  );
}
