const ChoiceOption = ({ questionId, option, checked, onAnswer }) => {
  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <label className="choice-option" htmlFor={`question-${questionId}-${option.value}`}>
      <input
        type="radio"
        id={`question-${questionId}-${option.value}`}
        name={`question-${questionId}`}
        value={option.value}
        checked={checked}
        onChange={handleChange}
      />
      {option.label}
    </label>
  );
};

export default ChoiceOption;
