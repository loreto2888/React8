import React, {useState} from 'react';
import {UserContext} from './UserContext';

export const UserProvider = ({children}) => {
  const [email, setEmail] = useState(() => localStorage.getItem('email') || '');
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');

  const logout = async () => {
    console.log("Cerrando sesion");
    setEmail("")
    setToken("");
    localStorage.setItem('email', "");
    localStorage.setItem('token', "");
  };

  const me = async () => {
    console.log("Obteniendo datos del usuario con token", token);
    const meResponse = await fetch("http://localhost:5000/api/auth/me", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }
    })
    if (!meResponse.ok) {
      console.log("Error en la respuesta de meResponse", meResponse);
      return null;
    }
    const meResponseJson = await meResponse.json();
    const meEmail = meResponseJson.email;
    const meId = meResponseJson.id;
    console.log("meEmail", meEmail);
    console.log("meId", meId);
    return meResponseJson;
  }

  const login = async (parmEmail, parmPassword) => {
    console.log("Iniciando sesion con email y password", parmEmail);
    const loginResponse = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: parmEmail,
        password: parmPassword
      })
    })
    if (!loginResponse.ok) {
      console.log("Error en la respuesta de loginResponse", loginResponse);
      return false;
    }
    const loginResponseJson = await loginResponse.json();
    setEmail(loginResponseJson.email);
    localStorage.setItem('email', loginResponseJson.email);
    setToken(loginResponseJson.token);
    localStorage.setItem('token', loginResponseJson.token);
    return true;
  };

  const register = async (parmEmail, parmPassword) => {
    console.log("Registrando con email y password", parmEmail);
    const registerResponse = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: parmEmail,
        password: parmPassword
      })
    })
    if (!registerResponse.ok) {
      const errorJson = await registerResponse.json();
      console.log(errorJson);
      return errorJson;
    }
    const registerResponseJson = await registerResponse.json();
    setEmail(registerResponseJson.email);
    localStorage.setItem('email', registerResponseJson.email);
    setToken(registerResponseJson.token);
    localStorage.setItem('token', registerResponseJson.token);
    return "OK";
  };

  return (
    <UserContext.Provider value={{token, register, login, logout, email, me}}>
      {children}
    </UserContext.Provider>
  );
};