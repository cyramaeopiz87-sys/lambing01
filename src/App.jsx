import React, { useState } from 'react';
import FloatingDecorations from './components/FloatingDecorations';
import GardenNav from './components/GardenNav';
import PageOneHello from './components/PageOneHello';
import PageTwoGarden from './components/PageTwoGarden';
import PageThreeSilly from './components/PageThreeSilly';
import PageFourMachine from './components/PageFourMachine';
import PageFiveGifts from './components/PageFiveGifts';
import PageSixBreak from './components/PageSixBreak';

export default function App() {
  const [currentPage, setCurrentPage] = useState('hello');

  const renderPage = () => {
    switch (currentPage) {
      case 'hello':
        return <PageOneHello onStart={() => setCurrentPage('garden')} />;
      case 'garden':
        return <PageTwoGarden />;
      case 'silly':
        return <PageThreeSilly />;
      case 'machine':
        return <PageFourMachine />;
      case 'gifts':
        return <PageFiveGifts />;
      case 'break':
        return <PageSixBreak />;
      default:
        return <PageOneHello onStart={() => setCurrentPage('garden')} />;
    }
  };

  return (
    <div className="app-shell">
      <FloatingDecorations />
      <main>{renderPage()}</main>
      <GardenNav currentPage={currentPage} onNavigate={setCurrentPage} />
    </div>
  );
}
