const formatProgress = (number, total) => `Pregunta ${number} de ${total}`;

const QuestionCard = ({ question, number, total, children }) => (
  <fieldset className="question" aria-describedby={`progress-${question.id}`}>
    <legend>{question.text}</legend>
    <p className="progress" id={`progress-${question.id}`}>
      {formatProgress(number, total)}{question.required ? ' · Obligatoria' : ''}
    </p>
    {children}
  </fieldset>
);

export default QuestionCard;
