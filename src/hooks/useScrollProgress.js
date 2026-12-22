import { useEffect, useState } from 'react';

// Dəyəri 0 ilə 1 arasında saxlayır
const clamp = (value) => Math.min(1, Math.max(0, value));

// Ümumi irəliləyişin bir hissəsini ayrıca 0..1-ə çevirir.
// Məs. getStep(progress, 0.2, 0.4): 0.2-yə qədər 0, 0.3-də 0.5, 0.4-dən sonra 1
export const getStep = (progress, start, end) =>
  clamp((progress - start) / (end - start));

// Hündür bölmənin nə qədər scroll olunduğunu qaytarır: 0 = başı, 1 = sonu
function useScrollProgress(trackRef) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const box = trackRef.current.getBoundingClientRect();
      // Bölmə ekrandan nə qədər hündürdürsə, o qədər scroll məsafəmiz var
      const distance = box.height - window.innerHeight;
      setProgress(clamp(-box.top / distance));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    // Səhifədən çıxanda dinləyiciləri silirik
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [trackRef]);

  return progress;
}

export default useScrollProgress;