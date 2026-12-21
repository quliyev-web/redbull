
import React from 'react';
import './App.css';

import Header from './components/Header/Header';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import Account from './components/Account/Account';
import Register from './components/Register/Register';

import ProductIntro from './Components/ProductIntro/ProductIntro';
import CanSlider from './Components/CanSlider/CanSlider';
import IllustrationSlider from './Components/IllustrationSlider/IllustrationSlider';
import CompanyVideo from './Components/CompanyVideo/CompanyVideo';
import Sustainability from './Components/Sustainability/Sustainability';
import SupportCenter from './Components/SupportCenter/SupportCenter';

import originalCan from './Components/Images/redbull-energy-drink.jpg';
import sugarfreeCan from './Components/Images/redbull-sugarfree.jpg';

function Home() {
  return (
    <div className="app">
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

      <CanSlider
        eyebrow="HƏR DADA UYĞUN QANADLAAAR"
        description="Red Bull Enerji İçkisi Çeşidləri"
        slideIds={['blue', 'apricot', 'yellow']}
        startIndex={2}
      />

      <IllustrationSlider />
      <CompanyVideo />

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

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Account" element={<Account />} />
          <Route path="/qeydiyyat" element={<Register />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
