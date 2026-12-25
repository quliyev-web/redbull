import { useRef } from 'react';
import { FaInfoCircle } from 'react-icons/fa';
import './SugarfreeStory.css';
import useScrollProgress, { getStep } from '../../../hooks/useScrollProgress';
import useRiseProgress from '../../../hooks/useRiseProgress';
import sugarfreeCan from '../../Images/redbull-sugarfree.jpg';
import capImage from '../../Images/cap.png';

const benefits = [
    {
        id: 1,
        title: 'Ayıq saxlayır',
        text: 'Red Bull Sugarfree tərkibindəki kofein konsentrasiyanı artırmağa və ayıqlığı yüksəltməyə kömək edir.',
    },
    {
        id: 2,
        title: 'Yorğunluğu azaldır',
        text: 'Red Bull Sugarfree tərkibindəki B qrupu vitaminləri (niasin, pantoten turşusu, B6, B12) yorğunluğun və halsızlığın azalmasına töhfə verir.',
    },
    {
        id: 3,
        title: 'Bədən balansını qoruyur',
        text: 'Red Bull Sugarfree insan bədənində təbii olaraq mövcud olan amin turşusudur və hüceyrə səviyyəsində su/elektrolit balansının tənzimlənməsi də daxil olmaqla bir sıra proseslərdə iştirak edir.',
    },
];

const ingredients = [
    {
        id: 'caffeine',
        title: 'Kofein',
        text: 'Red Bull Sugarfree 250 ml-lik hər bir bankasında 80 mq kofein var. Kofein diqqəti artırmağa və konsentrasiyanı yaxşılaşdırmağa kömək edir.',
    },
    {
        id: 'taurine',
        title: 'Taurin',
        text: 'Taurin ürəkdə və əzələlərdə ən çox rast gəlinən amin turşularından biridir. Bu maddə hüceyrə səviyyəsində su və elektrolit balansının tənzimlənməsi daxil olmaqla bir sıra proseslərdə iştirak edir.',
    },
    {
        id: 'vitamins',
        title: 'B-qrupu vitaminləri',
        text: 'B qrupu vitaminləri (niasin, pantoten turşusu, B6, B12) orqanizmdə yorğunluq və tükənmənin azalmasına töhfə verir.',
    },
    {
        id: 'sweeteners',
        title: 'Sukraloz və Acesulfam K',
        text: 'Sukraloz və Acesulfam K — dünyada ən çox test edilən və ən geniş istifadə olunan şəkər əvəzedicilərindən sayılır.',
    },
    {
        id: 'water',
        title: 'Su',
        text: 'Su Red Bull Sugarfree əsas inqrediyentidir. Onun keyfiyyətinə olan diqqət hər qurtumda ikonik dadı təmin edir.',
    },
];
// İçindəki yazı scroll etdikcə aşağıdan qalxır və görünür
function RiseText({ className, children }) {
    const boxRef = useRef(null);
    const rise = useRiseProgress(boxRef);

    // Bayır qutu yerində durur (onu ölçürük), içəridəki qutu hərəkət edir
    return (
        <div className={className} ref={boxRef}>
            <div
                style={{
                    opacity: rise,
                    transform: `translateY(${(1 - rise) * 130}px)`,
                }}
            >
                {children}
            </div>
        </div>
    );
}

function SugarfreeStory() {
    // İki ayrı "metr": biri faydaları, biri tərkib hissəsini ölçür
    const benefitsRef = useRef(null);
    const formulaRef = useRef(null);
    const benefitsProgress = useScrollProgress(benefitsRef);
    const formulaProgress = useScrollProgress(formulaRef);

    // 1) Mavi panel aşağıdan qalxıb ekranın ortasına gəlir
    const rise = getStep(benefitsProgress, 0, 0.25);
    // 2) Panel böyüyüb ekranın sol yarısını tutur
    const grow = getStep(benefitsProgress, 0.3, 1);
    // 3) Tərkib hissəsi ekranda ilişən kimi qapaq açılır
    const isOpen = formulaProgress > 0.02;

    // Hər kartın nə qədər gəldiyi (0..1): kartlar növbə ilə gəlir
    // Hər kartın nə qədər gəldiyi (0..1): biri bitən kimi növbəti başlayır
    const cardSteps = ingredients.map((_, index) => {
        const start = 0.22 + index * 0.15;
        return getStep(formulaProgress, start, start + 0.15);
    });

    const getCardStyle = (index) => {
        const step = cardSteps[index];
        // Bu kartın üstünə neçə kart gəlib
        const depth = cardSteps
            .slice(index + 1)
            .reduce((sum, nextStep) => sum + nextStep, 0);

        // Hərəkəti və görünməni CSS edir, buradan yalnız rəqəmlər gedir
        return { '--step': step, '--depth': depth };
    };

    return (
        <div className="sugarfree-story">
            {/* Sol tərəf: banka bütün bölmə boyu ekranda ilişib qalır */}
            <div className="sugarfree-story__left">
                <div
                    className="sugarfree-story__stage"
                    style={{ '--rise': rise, '--grow': grow }}
                >
                    <div className="sugarfree-story__panel" />

                    <div className="sugarfree-story__clip">
                        <div
                            className={
                                isOpen
                                    ? 'sugarfree-story__can-box is-open'
                                    : 'sugarfree-story__can-box'
                            }
                        >
                            <img className="sugarfree-story__cap" src={capImage} alt="" />
                            <img
                                className="sugarfree-story__can"
                                src={sugarfreeCan}
                                alt="Red Bull Sugarfree"
                            />
                        </div>
                    </div>

                    <div className="sugarfree-story__cards">
                        {ingredients.map((ingredient, index) => (
                            <div
                                key={ingredient.id}
                                className="sugarfree-story__card"
                                style={getCardStyle(index)}
                            >
                                <h3>{ingredient.title}</h3>
                                <p>{ingredient.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Sağ tərəf: yazılar adi qaydada scroll olunur */}
            <div className="sugarfree-story__benefits" ref={benefitsRef}>
                <p className="sugarfree-story__intro">
                    Orijinal Enerji İçkisi ilə eyni faydalarla amma şəkərsiz.
                </p>

                <RiseText>
                    <p className="sugarfree-story__eyebrow">FAYDALARI</p>
                    <h2 className="sugarfree-story__title">Red Bull Qanadlandırııır</h2>
                </RiseText>

                {benefits.map((benefit) => (
                    <RiseText key={benefit.id} className="sugarfree-story__benefit">
                        <h3>{benefit.title}</h3>
                        <p>{benefit.text}</p>
                    </RiseText>
                ))}
            </div>

            <div className="sugarfree-story__formula" ref={formulaRef}>
                <div className="sugarfree-story__content">
                    <p className="sugarfree-story__eyebrow">TƏRKİBİ</p>
                    <h2 className="sugarfree-story__title">Bu formula qanadlandırııır!</h2>
                    <p className="sugarfree-story__text">
                        Red Bull Sugarfree's unikal formulu yüksək keyfiyyətli
                        inqrediyentlərlə hazırlanıb.
                    </p>

                    <div className="sugarfree-story__sizes">
                        <FaInfoCircle className="sugarfree-story__icon" />
                        Mövcud ölçülər:
                        <span className="sugarfree-story__size">250 ml</span>
                    </div>

                    <button className="btn btn--red sugarfree-story__button">
                        Tərkibə bax
                    </button>
                </div>
            </div>
        </div>
    );
}

export default SugarfreeStory;