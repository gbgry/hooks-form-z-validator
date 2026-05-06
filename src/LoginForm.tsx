import type React from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";


interface ILogin{
    username: string;
    password: string;
}
export default function LoginForm() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

const {register, handleSubmit}= useForm<ILogin>()

//   const handleLogin = (data: ILogin) => {
//     e.preventDefault();
//     console.log("Login Data:", { username, password });
//   };

const onSubmit =(data: ILogin)=>{
    console.log("Login Data:", data);
}

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      <input
        placeholder="username"
        // value={username}
        // onChange={(e) => setUsername(e.target.value)}
        {...register("password")}
        className="border p-2"
      />

      <input
        placeholder="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2"
      />

      <button type="submit" className="bg-blue-500 text-white p-2">
        Login
      </button>
    </form>
  );
}
