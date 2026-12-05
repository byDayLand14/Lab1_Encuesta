const ChoiceOption = ({ questionId, option }) => {
  const handleChange = (event) => {
    console.log(questionId, event.target.value);
  };

  return (
    <label className="choice-option" htmlFor={`question-${questionId}-${option.value}`}>
      <input
        type="radio"
        id={`question-${questionId}-${option.value}`}
        name={`question-${questionId}`}
        value={option.value}
        onChange={handleChange}
      />
      {option.label}
    </label>
  );
};

export default ChoiceOption;
