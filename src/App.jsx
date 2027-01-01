
import React from 'react';
import './App.css';
import ClassicDrink from './pages/ClassicDrink';
import SugarfreeDrink from './pages/SugarfreeDrink';
import EditionDrink from './pages/EditionDrink';
import AllEditions from './pages/AllEditions';
import DrinkIngredients from './pages/DrinkIngredients';
import Header from './components/Header/Header';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import { Route, Routes, BrowserRouter } from 'react-router-dom';


import Account from './components/Account/Account';
import Register from './components/Register/Register';
import Music from './components/Maraqlar/Music/Music';
import Fitnes from './components/Maraqlar/Fitnes/Fitnes';
import Oyun from './components/Maraqlar/Oyunlar/Oyun';
import Soccer from './components/Maraqlar/Soccer/Soccer';
import Formula from './components/Maraqlar/F1/Formula';
import Cartoon from './components/Maraqlar/Cartoon/Cartoon';
import Lifecycle from './components/Maraqlar/Lifecycle/Lifecycle';
import Siyahi from './components/Maraqlar/Siyahi/Siyahi';

// "Bütün Red Bull Enerji İçkiləri" səhifəsinin komponentləri
import ProductIntro from './components/AllDrinks/ProductIntro/ProductIntro';
import CanSlider from './components/AllDrinks/CanSlider/CanSlider';
import IllustrationSlider from './components/AllDrinks/IllustrationSlider/IllustrationSlider';
import CompanyVideo from './components/AllDrinks/CompanyVideo/CompanyVideo';
import Sustainability from './components/AllDrinks/Sustainability/Sustainability';
import SupportCenter from './components/AllDrinks/SupportCenter/SupportCenter';

import originalCan from './components/Images/redbull-energy-drink.jpg';
import sugarfreeCan from './components/Images/redbull-sugarfree.jpg';


function Drinks() {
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
          to="/ickiler/klassik"
        />

        <ProductIntro
          eyebrow="ŞƏKƏRSİZ QANADLAAAR"
          title="Şəkərsiz Enerji İçkisi"
          image={sugarfreeCan}
          imageAlt="Red Bull Sugarfree"
          background="#009fe3"
          textColor="#ffffff"
          buttonVariant="white"
          to="/ickiler/sekersiz"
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
          <Route path="/ickiler" element={<Drinks />} />
          <Route path="/ickiler/klassik" element={<ClassicDrink />} />
          <Route path="/ickiler/klassik/terkib" element={<DrinkIngredients drinkId="classic" />} />
          <Route path="/ickiler/sekersiz" element={<SugarfreeDrink />} />
          <Route path="/ickiler/sekersiz/terkib" element={<DrinkIngredients drinkId="sugarfree" />} />
          <Route path="/ickiler/cesidler/:editionId" element={<EditionDrink />} />
          <Route path="/ickiler/cesidler/:editionId/terkib" element={<DrinkIngredients />} />
          <Route path="/ickiler/cesidler" element={<AllEditions />} />

          <Route path="/Account" element={<Account />} />
          <Route path="/qeydiyyat" element={<Register />} />

          <Route path="/tedbirler" element={<Events />} />
          <Route path="/tedbirler/:eventId" element={<EventDetail />} />

          <Route path="/maraqlar" element={<Siyahi />} />
          <Route path="/maraqlar/musiqi" element={<Music />} />
          <Route path="/maraqlar/fitnes" element={<Fitnes />} />
          <Route path="/maraqlar/oyunlar" element={<Oyun />} />
          <Route path="/maraqlar/futbol" element={<Soccer />} />
          <Route path="/maraqlar/f1" element={<Formula />} />

          <Route path="/cizgi-filmleri" element={<Cartoon />} />
          <Route path="/dayaniqliq" element={<Lifecycle />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
