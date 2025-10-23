import React, { useEffect, useState } from "react";
import { IoEyeOffSharp } from "react-icons/io5";
import { IoMdEye } from "react-icons/io";
import twitter_logo from "../assets/twitter-logo.png";
import api from "../api";

const ShowPassswrod = () => {
  const [isOPenEye, setisOPenEye] = useState(false);
  const [passwordStates, setpasswordStates] = useState({
    password: "",
    isPasswordisValid: false,
  });
  const [loading, setloading] = useState(false);

  const checkIsPasswordisValid = (password) => {
    const requiredPAss =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[._@!#$%-])[A-Za-z0-9._@!#$%-]{8,20}$/;

    const isMatches = requiredPAss.test(requiredPAss);

    setpasswordStates((prev) => {
      return {
        ...prev,
        isPasswordisValid: isMatches,
      };
    });
  };

  const sendPassword = async (password) => {
    const responce = await api.post("/signup/createAccount", {
      password,
    });

    return await responce.data;
  };

  const handleNext = async (password) => {
    const responce = await sendPassword(password);
    if (responce.succes) {
    }
  };
  useEffect(() => {
    checkIsPasswordisValid(passwordStates.password);
  }, [passwordStates.password]);

  return (
    <div class="signup bg-black/80 max-w-[90%] h-[480px] w-[550px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white rounded-2xl shadow-xl flex flex-col">
      <div class="flex justify-center relative w-full h-20 items-center px-6">
        <img
          src={twitter_logo}
          alt="twitter logo"
          class="w-12 h-12 absolute left-1/2 -translate-x-1/2"
        />
      </div>

      <div class="flex-1 flex flex-col justify-between px-10 pb-6">
        <div class="flex flex-col gap-2">
          <h2 class="text-3xl font-bold mb-2">Create strong password</h2>

          <div className="border-2 border-gray-200 w-full justify-between px-2  items-center rounded-2xl flex ">
            <input
              type={isOPenEye ? "text" : "password"}
              placeholder="Enter your password"
              class="w-full bg-transparent  rounded-xl px-3 py-1 outline-none mt-2 mb-2 "
              onChange={(e) => {
                const value = e.target.value;
                setpasswordStates((prev) => {
                  return {
                    ...prev,
                    password: value,
                  };
                });
              }}
            />
            {isOPenEye ? (
              <IoMdEye
                size={20}
                className=" cursor-pointer"
                onClick={() => {
                  setisOPenEye(false);
                }}
              />
            ) : (
              <IoEyeOffSharp
                size={20}
                className="cursor-pointer"
                onClick={() => {
                  setisOPenEye(true);
                }}
              />
            )}
          </div>
        </div>

        <button
          class="w-full text-sm font-semibold bg-white text-black py-3 rounded-full mt-10 cursor-pointer"
          disabled={
            passwordStates.isPasswordisValid ||
            passwordStates.password.length > 0 ||
            loading
          }
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ShowPassswrod;
