import { useEffect, useState } from 'react';
import { getStep } from './useScrollProgress';

// Elementin ekranda nə qədər yuxarı qalxdığını 0..1 kimi qaytarır.
// 0 = ekranın aşağısındadır, 1 = ortasına çatıb
function useRiseProgress(elementRef) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const { top } = elementRef.current.getBoundingClientRect();
      // Aşağı kənardan nə qədər qalxıb: 0 = aşağı kənar, 1 = yuxarı kənar
      const height = 1 - top / window.innerHeight;
      // Ekranın 20%-ində başlayır, 55%-ində bitir
      setProgress(getStep(height, 0.2, 0.55));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    // Səhifədən çıxanda dinləyiciləri silirik
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [elementRef]);

  return progress;
}

export default useRiseProgress;