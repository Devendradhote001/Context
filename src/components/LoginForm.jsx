import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { MyStore } from "../Context/MyContext";

const LoginForm = () => {
  let { usersData, setToggle } = useContext(MyStore);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm();

  const handleLogin = (data) => {
    let user = usersData.find(
      (val) => val.email === data.email && val.password === data.password
    );
    console.log(user);

    if (user) {
      toast.success("user logged in successfully");
    } else {
      toast.error("User not found");
    }
  };

  return (
    <div className="text-center w-[30%] flex flex-col gap-4">
      <h1 className="font-bold text-xl">Login</h1>
      <form
        onSubmit={handleSubmit(handleLogin)}
        className="flex flex-col gap-2"
        action=""
      >
        <input
          {...register("email", { required: true })}
          className="border p-2 rounded"
          type="email"
          placeholder="Email"
        />
        <input
          {...register("password", { required: true })}
          className="border p-2 rounded"
          type="password"
          placeholder="Password"
        />
        <input
          className="bg-blue-500 text-white p-2 rounded"
          type="submit"
          value="Register"
        />
      </form>
      <p className="">
        Don't have an account{" "}
        <span
          onClick={() => setToggle((prev) => !prev)}
          className="text-blue-500 cursor-pointer"
        >
          Register here
        </span>
      </p>
    </div>
  );
};

export default LoginForm;
