import React, { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import GardenBackdrop from './components/GardenBackdrop';
import OpeningScene from './components/scenes/OpeningScene';
import EnvelopeScene from './components/scenes/EnvelopeScene';
import BloomingScene from './components/scenes/BloomingScene';
import InterruptionScene from './components/scenes/InterruptionScene';
import BouquetScene from './components/scenes/BouquetScene';
import SunsetScene from './components/scenes/SunsetScene';

export default function App() {
  const [scene, setScene] = useState('opening');

  return (
    <MotionConfig reducedMotion="user">
      <div className="garden-world">
        <GardenBackdrop scene={scene} />
        <div className="paper-grain" aria-hidden="true" />

        <AnimatePresence mode="wait">
          {scene === 'opening' && (
            <OpeningScene key="opening" onNext={() => setScene('envelope')} />
          )}
          {scene === 'envelope' && (
            <EnvelopeScene key="envelope" onNext={() => setScene('blooming')} />
          )}
          {scene === 'blooming' && (
            <BloomingScene key="blooming" onNext={() => setScene('interruption')} />
          )}
          {scene === 'interruption' && (
            <InterruptionScene key="interruption" onNext={() => setScene('bouquet')} />
          )}
          {scene === 'bouquet' && (
            <BouquetScene key="bouquet" onNext={() => setScene('sunset')} />
          )}
          {scene === 'sunset' && (
            <SunsetScene key="sunset" onReplay={() => setScene('opening')} />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
