import { useId } from 'react';

const Panel = ({ title, children }) => {
  const id = useId();

  return (
    <section className="panel" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
};

export default Panel;
