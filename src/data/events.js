// Loqolar (png)
import wingsCupLogo from '../components/Images/red-bull-wings-cup.png';
import gymClashLogo from '../components/Images/red-bull-gym-clash-logo.png';
import pehlevanLogo from '../components/Images/red-bull-pehlevan-logo.png';
import yagliDirekLogo from '../components/Images/red-bull-yagli-direk.png';
import worldRunLogo from '../components/Images/wings-for-life-world-run-logo.png';
import fourScoreLogo from '../components/Images/four-2-score.png';
import turnItUpLogo from '../components/Images/red-bull-turn-it-up-logo.png';
import tetrisLogo from '../components/Images/red-bull-tetris-logo.png';
import danceLogo from '../components/Images/dance-your-style-logo.png';
import carParkDriftLogo from '../components/Images/red-bull-car-park-drift.png';
import qachaqachLogo from '../components/Images/red-bull-qachaqach.png';
import hardlineLogo from '../components/Images/red-bull-hardline-australia-logo.png';
import meoLogo from '../components/Images/meo-2024.png';

// Arxa şəkillər (jpg)
import wingsCupPhoto from '../components/Images/red-bull-wings-cup.jpg';
import worldRun2027Photo from '../components/Images/wings-for-life-world-run-vienna-2024-participants-catcher-car.jpg';
import pehlevanPhoto from '../components/Images/pehlevan.jpg';
import worldRun2026Photo from '../components/Images/wings-for-life-world-run-munxen.jpg';
import fourScorePhoto from '../components/Images/red-bull-four-2-score.jpg';
import turnItUpPhoto from '../components/Images/red-bull-turn-it-up-india-2023.jpg';
import dancePhoto from '../components/Images/red-bull-dance-you-style.jpg';
import worldRunReplayPhoto from '../components/Images/wings-for-life-world-run-2024-north-carolina-usa.jpg';
import hardlinePhoto from '../components/Images/red-bull-hardline-tasmania-2025.jpg';
import gymClashPhoto from '../components/Images/red-bull-gym-clash.jpg';
import yagliDirekPhoto from '../components/Images/red-bull-yagli-direk.jpg';
import tetrisPhoto from '../components/Images/red-bull-tetris-static.jpg';
import halfCourtPhoto from '../components/Images/red-bull-half-court.jpg';
import carParkDriftPhoto from '../components/Images/red-bull-car-park-drift.jpg';
import worldRunPhoto from '../components/Images/wings-for-life-world-run-2024-south-africa.jpg';
import qachaqachPhoto from '../components/Images/red-bull-qachaqach.jpg';
import meoPhoto from '../components/Images/red-bull-meo.jpg';
import soapboxPhoto from '../components/Images/red-bull-soapbox-race.jpg';

// Bayraqlar
import azFlag from '../components/Images/aze.svg';
import auFlag from '../components/Images/AUSTralia.svg';
import aeFlag from '../components/Images/cosmos-flag-AE.svg';

// Hər element bir kartdır. photo, logo, place və category olmaya da bilər.
// status: 'past' = Keçmiş Tədbirlər, 'open' = Registrations open, 'replay' = Təkrara Baxmaq
const events = [
  { id: 'wings-cup', title: 'Red Bull Wings Cup', date: '1 Noyabr 2026', flag: azFlag, place: 'Azərbaycan, Azerbaijan', category: 'ESPORTS', status: 'past', logo: wingsCupLogo, photo: wingsCupPhoto },
  { id: 'gym-clash-2026', title: 'Red Bull Gym Clash', date: '13 Sentyabr 2026', flag: azFlag, place: 'Azərbaycan, Azerbaijan', category: 'FİTNES', status: 'past', logo: gymClashLogo, photo: gymClashPhoto },
  { id: 'world-run-2027', title: 'Wings for Life World Run', date: '9 May 2027', category: 'QAÇIŞ', status: 'open', photo: worldRun2027Photo },
  { id: 'pehlevan', title: 'Red Bull Pəhləvan', date: '26 İyul 2026', category: 'FİTNES', status: 'past', logo: pehlevanLogo, photo: pehlevanPhoto },
  { id: 'yagli-direk', title: 'Red Bull Yağlı Dirək', date: '5 İyul 2026', status: 'past', logo: yagliDirekLogo, photo: yagliDirekPhoto },
  { id: 'world-run-2026', title: 'Wings for Life World Run 2026 – Azərbaycan', date: '10 May 2026', category: 'QAÇIŞ', status: 'replay', logo: worldRunLogo, photo: worldRun2026Photo },
  { id: 'four-2-score', title: 'Red Bull Four 2 Score', date: '9 May 2026', flag: azFlag, place: 'Baku, Azerbaijan', category: 'FUTBOL', status: 'past', logo: fourScoreLogo, photo: fourScorePhoto },
  { id: 'turn-it-up', title: 'Red Bull Turn It Up – DJ Battle', date: '8 Fevral 2026', flag: azFlag, place: 'FOMO Baku, Azerbaijan', category: 'MUSİQİ', status: 'past', logo: turnItUpLogo, photo: turnItUpPhoto },
  { id: 'tetris-final', title: 'Red Bull Tetris® Dünya Finalı', date: '13 Dekabr 2025', flag: aeFlag, place: 'Dubai Frame, United Arab Emirates', category: 'OYUNLAR', status: 'past', logo: tetrisLogo, photo: tetrisPhoto },
  { id: 'tetris', title: 'Red Bull Tetris®', date: '2 Noyabr 2025', flag: azFlag, place: 'Crescent Mall, Bakı, Azerbaijan', category: 'ESPORTS', status: 'past', logo: tetrisLogo, photo: tetrisPhoto },
  { id: 'half-court', title: 'Red Bull Half Court Azerbaijan 2025', date: '7 Sentyabr 2025', flag: azFlag, place: 'Baku, Azerbaijan', category: 'BASKETBOL', status: 'past', photo: halfCourtPhoto },
  { id: 'dance-your-style', title: 'Red Bull Dance Your Style Azerbaijan 2025', date: '9 Avqust 2025', category: 'RƏQS', status: 'past', logo: danceLogo, photo: dancePhoto },
  { id: 'car-park-drift', title: 'Red Bull Car Park Drift 2025', date: '28 İyun 2025', category: 'DRİFTİNG', status: 'past', logo: carParkDriftLogo, photo: carParkDriftPhoto },
  { id: 'gym-clash-2025', title: 'Red Bull Gym Clash 2025', date: '25 May 2025', flag: azFlag, place: 'Baku, Azerbaijan', category: 'FİTNES', status: 'past', logo: gymClashLogo, photo: gymClashPhoto },
  { id: 'world-run-replay', title: 'Wings for Life World Run', date: '4 May 2025', category: 'QAÇIŞ', status: 'replay', logo: worldRunLogo, photo: worldRunReplayPhoto },
  { id: 'world-run-2025', title: 'Wings For Life World Run 2025', date: '4 May 2025', category: 'QAÇIŞ', status: 'past', logo: worldRunLogo, photo: worldRunPhoto },
  { id: 'qachaqach', title: 'Red Bull Qaçaqaç 2025', date: '9 Fevral 2025', category: 'XİZƏK', status: 'past', logo: qachaqachLogo, photo: qachaqachPhoto },
  { id: 'hardline', title: 'Red Bull Hardline', date: '7 – 8 Fevral 2025', flag: auFlag, place: 'Maydena Bike Park, Australia', category: 'DAĞ VELOSİPEDLƏRİ', status: 'replay', logo: hardlineLogo, photo: hardlinePhoto },
  { id: 'meo', title: 'Red Bull M.E.O. Azerbaijan 2024', date: '25 Noyabr – 1 Dekabr 2024', category: 'OYUNLAR', status: 'past', logo: meoLogo, photo: meoPhoto },
  { id: 'soapbox', title: 'Red Bull Soapbox Race', date: '22 Sentyabr 2024', flag: azFlag, place: 'Bakı, Azərbaycan', category: 'SOAP BOX RACE', status: 'past', photo: soapboxPhoto },
];

export default events;