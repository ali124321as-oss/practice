import React, { useState } from "react";
import twitter_logo from "../assets/twitter-logo.png";
import {
  showSendCodePage,
  ShowPasswordPage,
  showResendPOPupForResendEmail,
  showSignUpForm,
} from "../redux/slice";
import { useDispatch, useSelector } from "react-redux";
import { IoArrowBack } from "react-icons/io5";
import api from "../api";
import ShowResendPOpup from "../component/showResendPOpup";

const SendCode = () => {
  const dispatch = useDispatch();

  const isShowResendPOPup = useSelector((state) => state.user.isShowResendPOpup);
  const emailMsg = useSelector((state) => state.user.emailMsg);
  const userEmail = useSelector((state) => state.user.userEmail);

  const [shortCode, setShortCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [codeError, setCodeError] = useState("");

  const verifyShortCode = async () => {
    try {
      const response = await api.post("/signup/verifyCode", {
        email: userEmail,
        token: shortCode,
      });
      return response.data;
    } catch (error) {
      console.error(error);
      return { success: false };
    }
  };

  const handleNext = async () => {
    if (!shortCode) return;

    setLoading(true);
    setCodeError(""); // clear previous error

    const data = await verifyShortCode();
    setLoading(false);

    if (data.success) {
      setShortCode("");
      dispatch(ShowPasswordPage(true));
         dispatch(showSendCodePage(false))
    } else {
      setCodeError("Your code is not correct");
    }
  };

  return (
    <div className="signup bg-black/80 max-w-[90%] h-[480px] w-[550px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white rounded-2xl shadow-xl flex flex-col">
      
      {/* HEADER */}
      <div className="flex justify-between relative w-full h-20 items-center px-6">
        <IoArrowBack
          className="text-2xl font-semibold cursor-pointer"
          onClick={() => {
            dispatch(showSendCodePage(false));
            dispatch(showSignUpForm(true));
          }}
        />
        <img
          src={twitter_logo}
          alt="twitter logo"
          className="w-6 h-6 absolute left-1/2 -translate-x-1/2"
        />
        <div className="w-[200px] flex justify-end items-center mt-15">
          <div className={isShowResendPOPup ? "visible" : "invisible"}>
            <ShowResendPOpup />
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 flex flex-col justify-between px-10 pb-6">
        <div className="flex flex-col">
          <h2 className="text-3xl font-bold mb-2">Enter verification code</h2>
          {emailMsg && (
            <p className="text-sm text-white/70 mb-4">
              {emailMsg}. Enter it below to continue.
            </p>
          )}

          <input
            type="text"
            placeholder="Enter code"
            className="w-full bg-transparent border border-white/30 rounded-xl px-3 py-3 outline-none mt-2 mb-2 placeholder-white/50"
            value={shortCode}
            onChange={(e) => setShortCode(e.target.value)}
          />

          <button
            className="w-full text-left text-sm underline underline-offset-2 text-blue-400 cursor-pointer"
            onClick={() => dispatch(showResendPOPupForResendEmail(!isShowResendPOPup))}
          >
            Didn’t receive email?
          </button>

          {codeError && <p className="text-red-500">{codeError}</p>}
        </div>

        <button
          className="w-full text-sm font-semibold bg-white text-black py-3 rounded-full mt-10 cursor-pointer"
          disabled={loading || shortCode.length === 0}
          onClick={handleNext}
        >
          {loading ? "Verifying..." : "Next"}
        </button>
      </div>
    </div>
  );
};

export default SendCode;
