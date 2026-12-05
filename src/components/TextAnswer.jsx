const TextAnswer = ({ questionId, value, onAnswer }) => {
  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <div className="field">
      <label htmlFor={`answer-${questionId}`}>Tu respuesta</label>
      <textarea id={`answer-${questionId}`} name={`answer-${questionId}`} rows="2" value={value} onChange={handleChange} />
    </div>
  );
};

export default TextAnswer;
