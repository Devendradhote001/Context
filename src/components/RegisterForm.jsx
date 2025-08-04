import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { MyStore } from "../Context/MyContext";

const RegisterForm = () => {
  let { usersData, setUsersData, setToggle } = useContext(MyStore);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm();

  const handleRegister = (data) => {
    let updatedData = [...usersData, data];
    setUsersData(updatedData);
    localStorage.setItem("users", JSON.stringify(updatedData));
    reset();
    toast.success("User registered Successfully");
  };

  return (
    <div className="text-center w-[30%] flex flex-col gap-4">
      <h1 className="font-bold text-xl">Register</h1>
      <form
        onSubmit={handleSubmit(handleRegister)}
        className="flex flex-col gap-2"
        action=""
      >
        <input
          {...register("username", { required: true })}
          className="border p-2 rounded"
          type="text"
          placeholder="User Name"
        />
        {errors.username && (
          <p className="text-red-700">User name is required</p>
        )}
        <input
          {...register("email", { required: true })}
          className="border p-2 rounded"
          type="email"
          placeholder="Email"
        />
        {errors.email && <p className="text-red-700">Email is required</p>}

        <input
          {...register("mobile", { required: true, minLength: 10 })}
          className="border p-2 rounded"
          type="number"
          placeholder="Mobile"
        />
        {errors.mobile?.type === "required" && (
          <p className="text-red-700">Mobile number is required</p>
        )}
        {errors.mobile?.type === "minLength" && (
          <p className="text-red-700">At least 10 digits required</p>
        )}

        <input
          {...register("password", { required: true })}
          className="border p-2 rounded"
          type="password"
          placeholder="Password"
        />
        {errors.password && (
          <p className="text-red-700">Password is required</p>
        )}

        <input
          disabled={!isValid}
          className="bg-blue-500 text-white p-2 rounded"
          type="submit"
          value="Register"
        />
      </form>
      <p className="">
        Alreaady have an account{" "}
        <span
          onClick={() => setToggle((prev) => !prev)}
          className="text-blue-500 cursor-pointer"
        >
          Login here
        </span>
      </p>
    </div>
  );
};

export default RegisterForm;
