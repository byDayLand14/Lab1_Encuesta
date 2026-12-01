const TextAnswer = ({ questionId }) => (
  <div className="field">
    <label htmlFor={`answer-${questionId}`}>Tu respuesta</label>
    <textarea id={`answer-${questionId}`} name={`answer-${questionId}`} rows="2" />
  </div>
);

export default TextAnswer;
