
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
import Reqs from './components/Maraqlar/Siyahi/InnerHistory/Reqs';
import Breking from './components/Maraqlar/Siyahi/InnerHistory/Breking';
import Festival from './components/Maraqlar/Siyahi/InnerHistory/Festival';
import McBattle from './components/Maraqlar/Siyahi/InnerHistory/McBattle';
import Snoubord from './components/Maraqlar/Siyahi/InnerHistory/Snoubord';
import Xizek from './components/Maraqlar/Siyahi/InnerHistory/Xizek';
import QarArabasi from './components/Maraqlar/Siyahi/InnerHistory/QarArabasi';
import Snowkayaking from './components/Maraqlar/Siyahi/InnerHistory/Snowkayaking';
import Motorinq from './components/Maraqlar/Siyahi/InnerHistory/Motorinq';
import Drifting from './components/Maraqlar/Siyahi/InnerHistory/Drifting';
import Kartinq from './components/Maraqlar/Siyahi/InnerHistory/Kartinq';
import MotoGP from './components/Maraqlar/Siyahi/InnerHistory/MotoGP';
import MotoGP2 from './components/Maraqlar/Siyahi/InnerHistory/MotoGP2';
import Dalis from './components/Maraqlar/Siyahi/InnerHistory/Dalis';
import Sorfinq from './components/Maraqlar/Siyahi/InnerHistory/Sorfinq';
import MartialArts from './components/Maraqlar/Siyahi/InnerHistory/MartialArts';
import Atletika from './components/Maraqlar/Siyahi/InnerHistory/Atletika';
import Chess from './components/Maraqlar/Siyahi/InnerHistory/Chess';
import Parkur from './components/Maraqlar/Siyahi/InnerHistory/Parkur';
import SerbestQacis from './components/Maraqlar/Siyahi/InnerHistory/SerbestQacis';
import Qacis from './components/Maraqlar/Siyahi/InnerHistory/Qacis';
import Dirmanma from './components/Maraqlar/Siyahi/InnerHistory/Dirmanma';
import UrbanClimbing from './components/Maraqlar/Siyahi/InnerHistory/UrbanClimbing';
import Tennis from './components/Maraqlar/Siyahi/InnerHistory/Tennis';
import Weightlifting from './components/Maraqlar/Siyahi/InnerHistory/Weightlifting';
import Slekleyn from './components/Maraqlar/Siyahi/InnerHistory/Slekleyn';
import AzadFutbol from './components/Maraqlar/Siyahi/InnerHistory/AzadFutbol';
import Travel from './components/Maraqlar/Siyahi/InnerHistory/Travel';
import Skeytbordinq from './components/Maraqlar/Siyahi/InnerHistory/Skeytbordinq';
import Basketbol from './components/Maraqlar/Siyahi/InnerHistory/Basketbol';
import Esports from './components/Maraqlar/Siyahi/InnerHistory/Esports';
import BaseTullanma from './components/Maraqlar/Siyahi/InnerHistory/BaseTullanma';
import Paraqlaydinq from './components/Maraqlar/Siyahi/InnerHistory/Paraqlaydinq';
import AerobatikUcus from './components/Maraqlar/Siyahi/InnerHistory/AerobatikUcus';
import DagVelosipedleri from './components/Maraqlar/Siyahi/InnerHistory/DagVelosipedleri';
import Elektronmusic from './components/History/Elektronmusic/Elektronmusic';
import Bars from './components/History/Bars/Bars';
import Frhyme from './components/History/Frhyme/Frhyme';
import Noton from './components/History/Noton/Noton';
import Samra from './components/History/Samra/Samra';
import Uran from './components/History/Uran/Uran';
import Trino from './components/History/Trino/Trino';
import Okaber from './components/History/Okaber/Okaber';
import TurnItUp from './components/History/TurnItUp/TurnItUp';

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
          <Route path="/maraqlar/musiqi/elektron-musiqi" element={<Elektronmusic />} />
          <Route path="/maraqlar/musiqi/64-bars" element={<Bars />} />
          <Route path="/maraqlar/musiqi/frhyme" element={<Frhyme />} />
          <Route path="/maraqlar/musiqi/noton" element={<Noton />} />
          <Route path="/maraqlar/musiqi/samra" element={<Samra />} />
          <Route path="/maraqlar/musiqi/uran" element={<Uran />} />
          <Route path="/maraqlar/musiqi/trino" element={<Trino />} />
          <Route path="/maraqlar/musiqi/okaber" element={<Okaber />} />
          <Route path="/maraqlar/musiqi/turn-it-up" element={<TurnItUp />} />
          <Route path="/maraqlar/reqs" element={<Reqs />} />
          <Route path="/maraqlar/breaking" element={<Breking />} />
          <Route path="/maraqlar/festival" element={<Festival />} />
          <Route path="/maraqlar/mc-battle" element={<McBattle />} />
          <Route path="/maraqlar/snoubordinq" element={<Snoubord />} />
          <Route path="/maraqlar/xizek" element={<Xizek />} />
          <Route path="/maraqlar/qar-arabasi" element={<QarArabasi />} />
          <Route path="/maraqlar/snowkayaking" element={<Snowkayaking />} />
          <Route path="/maraqlar/motorinq" element={<Motorinq />} />
          <Route path="/maraqlar/drifting" element={<Drifting />} />
          <Route path="/maraqlar/kartinq" element={<Kartinq />} />
          <Route path="/maraqlar/motogp" element={<MotoGP />} />
          <Route path="/maraqlar/moto-gp" element={<MotoGP2 />} />
          <Route path="/maraqlar/dalis" element={<Dalis />} />
          <Route path="/maraqlar/sorfinq" element={<Sorfinq />} />
          <Route path="/maraqlar/martial-arts" element={<MartialArts />} />
          <Route path="/maraqlar/atletika" element={<Atletika />} />
          <Route path="/maraqlar/chess" element={<Chess />} />
          <Route path="/maraqlar/parkur" element={<Parkur />} />
          <Route path="/maraqlar/serbest-qacis" element={<SerbestQacis />} />
          <Route path="/maraqlar/qacis" element={<Qacis />} />
          <Route path="/maraqlar/dirmanma" element={<Dirmanma />} />
          <Route path="/maraqlar/urban-climbing" element={<UrbanClimbing />} />
          <Route path="/maraqlar/tennis" element={<Tennis />} />
          <Route path="/maraqlar/weightlifting" element={<Weightlifting />} />
          <Route path="/maraqlar/slekleyn" element={<Slekleyn />} />
          <Route path="/maraqlar/azad-uslublu-futbol" element={<AzadFutbol />} />
          <Route path="/maraqlar/travel" element={<Travel />} />
          <Route path="/maraqlar/skeytbordinq" element={<Skeytbordinq />} />
          <Route path="/maraqlar/basketbol" element={<Basketbol />} />
          <Route path="/maraqlar/esports" element={<Esports />} />
          <Route path="/maraqlar/base-tullanma" element={<BaseTullanma />} />
          <Route path="/maraqlar/paraqlaydinq" element={<Paraqlaydinq />} />
          <Route path="/maraqlar/aerobatik-ucus" element={<AerobatikUcus />} />
          <Route path="/maraqlar/dag-velosipedleri" element={<DagVelosipedleri />} />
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
