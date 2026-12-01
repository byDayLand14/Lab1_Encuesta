const ChoiceOption = ({ questionId, option }) => (
  <div className="option">
    <input
      type="radio"
      id={`question-${questionId}-${option.value}`}
      name={`question-${questionId}`}
      value={option.value}
    />
    <label htmlFor={`question-${questionId}-${option.value}`}>{option.label}</label>
  </div>
);

export default ChoiceOption;
