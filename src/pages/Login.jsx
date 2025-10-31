import { useState } from 'react';
import {useUser} from "../context/useUser.jsx";

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const {login} = useUser();

  const handleSubmit = async (e) => {
      e.preventDefault();
      if (!email || !password) {
          alert('Todos los campos son obligatorios');
          return;
      }
    if (password.length < 6) {
      alert('La contraseña debe tener al menos 6 caracteres');
      return;
    }
      const respuestaLogin = await login(email, password)
      if (!respuestaLogin) {
            alert('Credenciales incorrectas');
            return;
      }
      alert('¡Autenticación exitosa!');
  };

  return (
    <section className="container py-5" style={{ maxWidth: 400 }}>
      <h2 className="mb-4">Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" />
        </div>
        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>
    </section>
  );
};

export default Login;