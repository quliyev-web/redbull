import './App.css';
import ProductIntro from './Components/ProductIntro/ProductIntro';
import CanSlider from './Components/CanSlider/CanSlider';
import IllustrationSlider from './Components/IllustrationSlider/IllustrationSlider';
import CompanyVideo from './Components/CompanyVideo/CompanyVideo';
import Sustainability from './Components/Sustainability/Sustainability';
import SupportCenter from './Components/SupportCenter/SupportCenter';
import originalCan from './Components/Images/redbull-energy-drink.jpg';
import sugarfreeCan from './Components/Images/redbull-sugarfree.jpg';

function App() {
  return (
    <div className="app">
      {/* Header  hissəsidir */}

      {/* İki bölmə bir qutuda: sugarfree hero-nun üstünə sürüşür */}
      <div className="intro-stack">
        <ProductIntro
          eyebrow="RED BULL ENERJİ İÇKİLƏRİ"
          title="Orijinal Red Bull"
          text="Red Bull Enerji İçkisi dünya miqyasında öndə gedən idmançılar, işgüzar peşəkarlar, universitet tələbələri və uzunmüddətli səyahətçilər tərəfindən dəyərləndirilib."
          image={originalCan}
          imageAlt="Red Bull Energy Drink"
          background="#ffffff"
          textColor="#0a1a2f"
          buttonVariant="red"
          isSticky
        />
        <ProductIntro
          eyebrow="ŞƏKƏRSİZ QANADLAAAR"
          title="Şəkərsiz Enerji İçkisi"
          image={sugarfreeCan}
          imageAlt="Red Bull Sugarfree"
          background="#009fe3"
          textColor="#ffffff"
          buttonVariant="white"
        />
      </div>

      {/* Eyni komponent, yalnız 3 banka: Blue, Apricot, Yellow.
          startIndex 2 = bu siyahıda Yellow slaydından başlayır */}
      <CanSlider
        eyebrow="HƏR DADA UYĞUN QANADLAAAR"
        description="Red Bull Enerji İçkisi Çeşidləri"
        slideIds={['blue', 'apricot', 'yellow']}
        startIndex={2}
      />

      <IllustrationSlider />
      <CompanyVideo />

      {/* Eyni komponent, bütün 5 banka; startIndex 0 = Red Bull slaydından başlayır */}
      <CanSlider
        eyebrow="RED BULL ENERJİ İÇKİSİ"
        description="Red Bull Enerji İçkilərinin bütün çeşidlərini kəşf et."
        startIndex={0}
      />

      <Sustainability />
      <SupportCenter />
      
    </div>
  );
}

export default App;