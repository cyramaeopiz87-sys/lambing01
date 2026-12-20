import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import WorldBackdrop from './components/WorldBackdrop';
import OpeningScene from './components/scenes/OpeningScene';
import EnvelopeScene from './components/scenes/EnvelopeScene';
import BloomingGardenScene from './components/scenes/BloomingGardenScene';
import BubbaQuestScene from './components/scenes/BubbaQuestScene';
import VirtualBouquetScene from './components/scenes/VirtualBouquetScene';
import SunsetFinaleScene from './components/scenes/SunsetFinaleScene';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [scene, setScene] = useState('opening');
  const [muted, setMuted] = useState(false);
  const [butterfliesPaused, setButterfliesPaused] = useState(false);

  const handleEnterWorld = () => {
    soundEngine.startAmbientMusic();
    setScene('envelope');
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
  };

  return (
    <div className="world-root">
      <WorldBackdrop scene={scene} butterfliesPaused={butterfliesPaused} />

      <button
        type="button"
        className="audio-toggle"
        onClick={toggleMute}
        aria-label={muted ? 'Unmute audio' : 'Mute audio'}
        title={muted ? 'Unmute audio' : 'Mute audio'}
      >
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>

      <main className="world-stage">
        {scene === 'opening' && <OpeningScene onEnter={handleEnterWorld} />}
        {scene === 'envelope' && (
          <EnvelopeScene onNext={() => setScene('garden')} />
        )}
        {scene === 'garden' && (
          <BloomingGardenScene onNext={() => setScene('quest')} />
        )}
        {scene === 'quest' && (
          <BubbaQuestScene
            onPauseButterflies={setButterfliesPaused}
            onComplete={() => setScene('bouquet')}
          />
        )}
        {scene === 'bouquet' && (
          <VirtualBouquetScene onNext={() => setScene('sunset')} />
        )}
        {scene === 'sunset' && (
          <SunsetFinaleScene onRestart={() => setScene('opening')} />
        )}
      </main>
    </div>
  );
}
