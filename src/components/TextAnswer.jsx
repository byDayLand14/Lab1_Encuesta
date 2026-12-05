const TextAnswer = ({ questionId }) => {
  const handleChange = (event) => {
    console.log(questionId, event.target.value);
  };

  return (
    <div className="field">
      <label htmlFor={`answer-${questionId}`}>Tu respuesta</label>
      <textarea id={`answer-${questionId}`} name={`answer-${questionId}`} rows="2" onChange={handleChange} />
    </div>
  );
};

export default TextAnswer;
