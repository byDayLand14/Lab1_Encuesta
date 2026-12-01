const RegisterForm = () => (
  <form>
    <div className="field">
      <label htmlFor="register-name">Nombre</label>
      <input id="register-name" name="name" type="text" />
    </div>
    <div className="field">
      <label htmlFor="register-email">Correo</label>
      <input id="register-email" name="email" type="email" aria-describedby="email-help" />
      <small id="email-help">Ingresa tu correo institucional.</small>
    </div>
    <div className="field">
      <label htmlFor="register-career">Carrera</label>
      <input id="register-career" name="career" type="text" />
    </div>
    <button type="button">Registrar</button>
  </form>
);

export default RegisterForm;
