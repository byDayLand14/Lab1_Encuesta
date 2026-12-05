const ChoiceOption = ({ questionId, option, answer, onChange }) => {
  const handleChange = (event) => {
    onChange(questionId, event.target.value);
  };

  return (
    <label className="choice-option" htmlFor={`question-${questionId}-${option.value}`}>
      <input
        type="radio"
        id={`question-${questionId}-${option.value}`}
        name={`question-${questionId}`}
        value={option.value}
        checked={answer === option.value}
        onChange={handleChange}
      />
      {option.label}
    </label>
  );
};

export default ChoiceOption;
