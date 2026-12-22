import './ProductBenefits.css';
// Müvəqqəti şəkil: orijinal illüstrasiyanı Images-ə atandan sonra yalnız bu yolu dəyiş
import benefitsImage from '../../Images/BenefitsList.jpg';

const benefits = [
  {
    id: 1,
    title: 'Ayıq saxlayır',
    text: 'Red Bull Enerji İçkisi tərkibindəki kofein konsentrasiyanı artırmağa və ayıqlığı yüksəltməyə kömək edir.',
  },
  {
    id: 2,
    title: 'Yorğunluğu azaldır',
    text: 'Red Bull Enerji İçkisi tərkibindəki B qrupu vitaminləri (niasin, pantoten turşusu, B6, B12) yorğunluğun və halsızlığın azalmasına töhfə verir.',
  },
  {
    id: 3,
    title: 'Günə güclü başla',
    text: 'Red Bull Enerji İçkisi tərkibindəki şəkər sürətli sorulan karbohidrat formasıdır və beynin və əzələlərin enerji mənbəyi kimi bir çox bioloji proseslərdə iştirak edir.',
  },
];

function ProductBenefits() {
  return (
    <div className="product-benefits">
      <p className="product-benefits__eyebrow">FAYDALARI</p>
      <h2 className="product-benefits__title">Red Bull Qanadlandırııır</h2>

      <div className="product-benefits__row">
        <img
          className="product-benefits__image"
          src={benefitsImage}
          alt="Red Bull illüstrasiyası"
        />

        <div className="product-benefits__list">
          {/* Hər fayda üçün başlıq və mətn */}
          {benefits.map((benefit) => (
            <div key={benefit.id}>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductBenefits;