import { useRef } from 'react';
import './EditionsFlavors.css';
import { getStep } from '../../../hooks/useScrollProgress';
import useViewProgress from '../../../hooks/useViewProgress';
import { RiseText } from '../../SugarfreeDrink/SugarfreeStory/SugarfreeStory';
import apricotCan from '../../Images/redbull-apricot.jpg';

const flavorTexts = [
  {
    id: 1,
    title: 'DADLAR',
    text: 'Seçim azadlığı səndədir! Hər Red Bull Editions dadı fərqlidir, amma hamısı orijinal Red Bull Enerji İçkisində olan əsas inqrediyentlərlə hazırlanır.',
  },
  {
    id: 2,
    title: 'MÖVSÜMƏ ÖZƏL',
    text: 'Yeni Red Bull Enerji İçkisi dadları mövsümə uyğun təqdim edilir. Bu limitli dadlar qısa müddət ərzində mövcud olur. Onlar tükənməmiş sınamaq fürsətini qaçırma!',
  },
];

function EditionsFlavors() {
  const sectionRef = useRef(null);
  const progress = useViewProgress(sectionRef);

  // Panel yolun 18%-indən 40%-inə qədər böyüyür və yuxarı qalxır
  const grow = getStep(progress, 0.18, 0.4);

  return (
    <div className="editions-flavors" ref={sectionRef}>
      <div className="editions-flavors__visual" style={{ '--grow': grow }}>
        <div className="editions-flavors__panel" />
        <div className="editions-flavors__clip">
          <img
            className="editions-flavors__can"
            src={apricotCan}
            alt="Red Bull Apricot Edition"
          />
        </div>
      </div>

      <div className="editions-flavors__texts">
        {flavorTexts.map((item) => (
          <RiseText key={item.id} className="editions-flavors__item">
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </RiseText>
        ))}
      </div>
    </div>
  );
}

export default EditionsFlavors;