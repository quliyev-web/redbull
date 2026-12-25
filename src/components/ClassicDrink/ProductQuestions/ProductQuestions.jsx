import { Fragment, useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import './ProductQuestions.css';

const defaultQuestions = [
  {
    id: 1,
    question: 'Red Bull enerji içkisi hansı ölçülərdə mövcuddur?',
    answer:
      'Red Bull enerji içkisi 250 ml və 355 ml-lik qablarda mövcuddur. Qab ölçüləri satış məntəqəsindən asılı olaraq dəyişə bilər.',
  },
  {
    id: 2,
    question: 'Red Bull Enerji İçkisi veganlar üçün uyğundurmu?',
    answer:
      'Red Bull Enerji İçkisi, Red Bull Sugarfree və Red Bull Editions tərkibində heyvan mənşəli heç bir məhsul və ya maddə yoxdur.',
  },
  {
    id: 3,
    question: 'Red Bull Enerji İçkisi harada istehsal olunur?',
    answer:
      'Red Bull-un qlobal istehsal mərkəzləri əsasən Avstriya, İsveçrə və ABŞ-da yerləşir.',
  },
  {
    id: 4,
    question: 'Red Bull Enerji İçkisinin bir bankasında nə qədər kofein var?',
    answer:
      '250 ml-lik bir Red Bull Enerji İçkisi təxminən evdə dəmlənmiş bir fincan qəhvəyə bərabər olan 80 mq kofein tərkiblidir. Kofeinin miqdarı bankanın ölçüsünə görə dəyişə bilər.',
  },
  {
    id: 5,
    question: 'Red Bull enerji içkisi hansı ölçülərdə mövcuddur?',
    answer:
      'Red Bull enerji içkisi 250 ml və 355 ml-lik qablarda mövcuddur. Qab ölçüləri satış məntəqəsindən asılı olaraq dəyişə bilər.',
  },
];

function ProductQuestions({ questions = defaultQuestions }) {
  // Hansı sualın seçildiyini saxlayırıq, başda birinci sual açıqdır
  const [activeId, setActiveId] = useState(1);

  const [isOpen, setIsOpen] = useState(true);

  const handleClick = (id) => {
    // Eyni sualdırsa: açıqdırsa bağla, bağlıdırsa aç. Başqa sualdırsa: aç
    setIsOpen(id === activeId ? !isOpen : true);
    setActiveId(id);
  };

  const activeQuestion = questions.find((item) => item.id === activeId);

  // Cavab iki yerdə işlənir (yanda və sualın altında), ona görə bir dəfə yazırıq
  const answerContent = (
    <>
      <p>{activeQuestion.answer}</p>
      <button className="product-questions__link">Tam cavabı gör</button>
    </>
  );

  return (
    <div className="product-questions">
      <h2 className="product-questions__title">Əlaqəli suallar</h2>

      <div className="product-questions__row">
        <div className="product-questions__list">
          {questions.map((item) => {
            const isActive = item.id === activeId;

            const isExpanded = isActive && isOpen;

            return (
              <Fragment key={item.id}>
                <button
                  className={
                    isActive
                      ? 'product-questions__item is-active'
                      : 'product-questions__item'
                  }
                  // Klikləyəndə bu sual aktiv olur və cavab dəyişir
                  onClick={() => handleClick(item.id)}
                >
                  {item.question}
                  {/* Ox: açıq sualda yuxarı, bağlıda aşağı baxır */}
                  <span className="product-questions__arrow">
                    {isExpanded ? <FiChevronUp /> : <FiChevronDown />}
                  </span>
                </button>

                {/* Tablet və mobil: cavab sualın altında */}
                {isExpanded && (
                  <div className="product-questions__answer product-questions__answer--inline">
                    {answerContent}
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>

        {/* Masaüstü: cavab sağda. key dəyişəndə cavab yumşaq görünür */}
        <div
          className="product-questions__answer product-questions__answer--side"
          key={activeId}
        >
          {answerContent}
        </div>
      </div>

      <button className="btn btn--red product-questions__button">
        Daha çox Sual-Cavaba bax
      </button>
    </div>
  );
}

export default ProductQuestions;