import './SupportCenter.css';

function SupportCenter() {
  return (
    <section className="support-center">
      <div className="support-center__card">
        <p className="support-center__eyebrow">DƏSTƏK VƏ ƏLAQƏ</p>
        <h2 className="support-center__title">Red Bull Dəstək mərkəzi</h2>
        <p className="support-center__text">
          Cavablar tap, sual-cavabları araşdır və ya əlaqə saxla – hamısı bir
          yerdə...
        </p>
        <button className="btn btn--red support-center__button">
          Dəstək al
        </button>
      </div>
    </section>
  );
}

export default SupportCenter;