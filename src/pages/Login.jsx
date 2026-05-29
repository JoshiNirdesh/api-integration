import React, { useState } from "react";
import AuthServices from "../services/AuthServices";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const data = await AuthServices.login({ username, password });
    AuthServices.saveToken(data.accessToken);
    AuthServices.saveUser(data.username);
    toast.success("Login Successfully", {
      autoClose: 2000,
    });
    navigate("/dashboard");
  };
  return (
    <div>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter a username"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter a password"
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Login;
