const ChoiceOption = ({ questionId, option }) => (
  <label className="choice-option" htmlFor={`question-${questionId}-${option.value}`}>
    <input
      type="radio"
      id={`question-${questionId}-${option.value}`}
      name={`question-${questionId}`}
      value={option.value}
    />
    {option.label}
  </label>
);

export default ChoiceOption;
