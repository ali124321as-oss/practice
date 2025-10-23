import React, { useRef } from "react";
import twitter_logo from "../assets/twitter-logo.png";
import google_icon from "../assets/google_icon.png";
import { useDispatch, useSelector } from "react-redux";
import { showSignUpForm, showLoginForm } from "../redux/slice";
import SignUp from "./SignUp";
import Login from "./Login";
  

import SendCode from "./sendCode";
import ShowPassswrod from "../component/ShowPassswrod";

const CreatingAccount = () => {
  const dispatch = useDispatch();
  const isShowSignupForm = useSelector((state) => {
    return state.user.isShowSignupForm;
  });
  const allState = useSelector((state) => {
    return state.user;
  });

  const isShowSendCodePage = allState.isShowSendCodePage;
    const isShowPAsswordPage=allState.isShowpasswordPage

  const isShowLoginform = useSelector((state) => {
    return state.user.isShowLoginForm;
  });

  return (
    <div
      className={`relative flex min-h-screen text-white transition-all duration-300 ${
        isShowSignupForm || isShowLoginform||isShowSendCodePage||isShowPAsswordPage
          ? "bg-black/70 backdrop-blur-md"
          : "bg-black"
      }`}
    >
      {/* SignUp modal */}
      {isShowSignupForm && (
        <div className="absolute inset-0 flex justify-center items-center z-20">
          <SignUp />
        </div>
      )}
      {/* login model */}
      {isShowLoginform && (
        <div className="absolute inset-0 flex justify-center items-center z-20">
          <Login />
        </div>
      )}
      
 


      {/* //   show send code page */}

      {isShowSendCodePage && <SendCode />}
         {/* show password page  */}
            {
                 isShowPAsswordPage&&<ShowPassswrod/>
            }
      {/* Left side image */}
           

      <div className="hidden md:flex w-1/2 justify-center items-center bg-transparent">
        <img src={twitter_logo} alt="Twitter logo" className="w-2/3" />
      </div>

      {/* Right side content */}
      <div className="flex flex-col justify-center px-8 md:px-16 w-full md:w-1/2 bg-transparent">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-8 text-[#E7E9EA]">
          Happening now
        </h1>

        <h2 className="text-2xl font-semibold mb-6 text-[#E7E9EA]">
          Join today.
        </h2>

        {/* Signup with Google */}
        <button className="flex cursor-pointer items-center justify-center gap-2 bg-white text-black font-semibold rounded-full px-6 py-3 hover:bg-[#E6E6E6] transition w-full">
          <img src={google_icon} alt="Google icon" className="w-5 h-5" />
          Sign up with Google
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow h-px bg-[#2F3336]"></div>
          <span className="px-3 text-[#71767B] font-medium">or</span>
          <div className="flex-grow h-px bg-[#2F3336]"></div>
        </div>

        {/* Create account button */}
        <button
          className="bg-white cursor-pointer hover:bg-[#1A8CD8] text-black font-bold rounded-full px-6 py-3 w-full transition"
          onClick={() => dispatch(showSignUpForm(true))}
        >
          Create account
        </button>

        {/* Already have account */}
        <div className="mt-10">
          <p className="text-[#71767B] mb-3 text-lg">
            Already have an account?
          </p>
          <button
            className="border border-[#536471] text-white font-semibold rounded-full px-6 py-2 hover:bg-[#181818] transition cursor-pointer"
            onClick={() => {
              dispatch(showLoginForm(true));
            }}
          >
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatingAccount;
