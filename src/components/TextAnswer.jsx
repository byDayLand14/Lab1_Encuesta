const TextAnswer = ({ questionId, answer, onChange }) => {
  const handleChange = (event) => {
    onChange(questionId, event.target.value);
  };

  return (
    <div className="field">
      <label htmlFor={`answer-${questionId}`}>Tu respuesta</label>
      <textarea id={`answer-${questionId}`} name={`answer-${questionId}`} rows="2" value={answer} onChange={handleChange} />
    </div>
  );
};

export default TextAnswer;
