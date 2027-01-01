import { FaInfoCircle } from 'react-icons/fa';
import './InfoBox.css';

// Boz qutu: solda başlıq və mətn, sağda isə içinə nə yazsaq o (children)
function InfoBox({ title, text, children }) {
  return (
    <div className="info-box">
      {/* Sol kənardakı qırmızı "i" nişanı */}
      <span className="info-box__badge">
        <FaInfoCircle />
      </span>

      <div className="info-box__content">
        <h3 className="info-box__title">{title}</h3>
        {/* text verilməyibsə, <p> ümumiyyətlə yaranmır */}
        {text && <p className="info-box__text">{text}</p>}
      </div>

      {children}
    </div>
  );
}

export default InfoBox;