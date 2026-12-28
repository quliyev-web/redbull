import { useEffect, useState } from 'react';
import { getStep } from './useScrollProgress';

// Elementin ekrandan nə qədər keçdiyini 0..1 kimi qaytarır.
// 0 = aşağıdan indi görünür, 1 = yuxarıdan tam çıxıb
function useViewProgress(elementRef) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const { top, height } = elementRef.current.getBoundingClientRect();
      const screen = window.innerHeight;
      // Element bütöv keçənə qədər gedəcəyi yol = ekran + öz hündürlüyü
      setProgress(getStep(screen - top, 0, screen + height));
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

export default useViewProgress;