import React, { useRef, useState } from "react";
import twitter_logo from "../assets/twitter-logo.png";
import { useDispatch, useSelector } from "react-redux";
import {
  showSignUpForm,
  showSendCodePage,
  setUserEmail,
  setEmailMSg,
} from "../redux/slice";
import "./Css/SignUP.css";
import api from "../api";


const SignUp = () => {
  const dispatch = useDispatch();
  const email = useSelector((state) => state.user.userEmail);

  const [emailError, setEmailError] = useState("");
  const [disableNextButtton, setDisableNextButtton] = useState(false);
  const [userNameError, setUserNameError] = useState("");
  const [dateOfBirthError, setDateOfBirthError] = useState("");
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [isUserNameValid, setIsUserNameValid] = useState(false);

  const userNameRef = useRef();
  const monthRef = useRef();
  const dayRef = useRef();
  const yearRef = useRef();

  const nameValidation = /^[A-Za-z ]{3,20}$/;
  const emailValidation = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{1,}$/;

  const createYear = (index) => 1905 + index;

  const GetISOFormatOFDateOFBirth = (month, day, year) => {
    const today = new Date();
    const currentDate = today.toISOString().split("T")[0];
    const monthIndex = new Date(`${month} 1, ${year}`).getMonth();
    const userDate = new Date(year, monthIndex, day);
    const userDateOFBirth = userDate.toISOString().split("T")[0];
    return { currentDate, userDateOFBirth };
  };

  const getAge = (currIsoDate, userDateOFBirth) => {
    const [currYear, currMonth, currDay] = currIsoDate.split("-");
    const [userYear, userMonth, userDay] = userDateOFBirth.split("-");
    let age = Number(currYear) - Number(userYear);
    const monthDiff = Number(currMonth) - Number(userMonth);
    const dayDiff = Number(currDay) - Number(userDay);
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) age--;
    return age;
  };

  const sendSignupData = async (name, email, dateOfBirth) => {
    try {
      const response = await api.post(`/signup`, {
        name,
        email,
        dateOfBirth,
      });
      return response.data;
    } catch (error) {
      console.error(error);
      return { success: false };
    }
  };

  const validateName = () => {
    const name = userNameRef.current.value.trim();
    if (!name) {
      setUserNameError("Name cannot be empty");
      setIsUserNameValid(false);
      return false;
    }
    if (!nameValidation.test(name)) {
      setUserNameError("Invalid username (3–20 chars, letters only)");
      setIsUserNameValid(false);
      return false;
    }
    setUserNameError("");
    setIsUserNameValid(true);
    return true;
  };

  const validateEmail = () => {
    if (!email) {
      setEmailError("Email cannot be empty");
      setIsEmailValid(false);
      return false;
    }
    if (!emailValidation.test(email)) {
      setEmailError("Invalid email address");
      setIsEmailValid(false);
      return false;
    }
    setEmailError("");
    setIsEmailValid(true);
    return true;
  };

  const validateDOB = () => {
    const month = monthRef.current.value;
    const day = dayRef.current.value;
    const year = yearRef.current.value;

    if (!month || !day || !year) {
      setDateOfBirthError("Please select complete date of birth");
      return false;
    }

    const { currentDate, userDateOFBirth } = GetISOFormatOFDateOFBirth(
      month,
      day,
      year
    );

    const age = getAge(currentDate, userDateOFBirth);
    if (age < 13) {
      setDateOfBirthError("Age must be at least 13 years");
      return false;
    }
    setDateOfBirthError("");
    return true;
  };

  const handleNext = async () => {
    const isNameValid = validateName();
    const isEmailCurrentValid = validateEmail();
    const isDOBValid = validateDOB();

    if (!isNameValid || !isEmailCurrentValid || !isDOBValid) return;

    const month = monthRef.current.value;
    const day = dayRef.current.value;
    const year = yearRef.current.value;
    const { userDateOFBirth } = GetISOFormatOFDateOFBirth(month, day, year);
    const name = userNameRef.current.value.trim();

    try {
      setDisableNextButtton(true);
      const data = await sendSignupData(name, email, userDateOFBirth);
            console.log('data',data);
            
      if (data.success) {
        dispatch(showSignUpForm(false));
        dispatch(showSendCodePage(true));
             dispatch(setEmailMSg("we have sent you code"))
      } else {
        if (data.errors?.emailError) {
          setEmailError(data.errors.emailError);
          setIsEmailValid(false);
        }
      }
    } finally {
      setDisableNextButtton(false);
    }
  };

  return (
    <div className="signup-box bg-black/80 max-w-[70%] w-[550px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white rounded-2xl shadow-lg p-6">
      <div className="flex w-[50%] justify-between items-center mb-6">
        <p
          className="text-xl font-bold cursor-pointer text-white"
          onClick={() => dispatch(showSignUpForm(false))}
        >
          X
        </p>
        <img src={twitter_logo} className="h-15" alt="" />
      </div>

      <div className="w-full flex flex-col items-center gap-10">
        <h1 className="font-bold text-2xl text-white">Create your Account</h1>

        {/* Name */}
        <div className="flex flex-col w-[85%]">
          <div className="flex flex-col border border-gray-400 p-2 rounded-md mb-2">
            <p className="text-white">Name</p>
            <input
              type="text"
              ref={userNameRef}
              onChange={validateName}
              className="w-[50%] text-white border-none outline-none bg-transparent"
            />
          </div>
          {userNameError && <p className="text-red-500 text-sm">{userNameError}</p>}
        </div>

        {/* Email */}
        <div className="flex flex-col w-[85%]">
          <div className="flex flex-col border border-gray-400 p-2 rounded-md mb-2">
            <p className="text-white">Email</p>
            <input
              type="text"
              onChange={(e) => {
                dispatch(setUserEmail(e.target.value));
                validateEmail();
              }}
              className="w-[50%] text-white border-none outline-none bg-transparent ml-2"
            />
          </div>
          {emailError && <p className="text-red-500 text-sm">{emailError}</p>}
        </div>

        {/* DOB */}
        <div className="flex flex-col gap-4 w-[85%]">
          <div className="flex flex-col gap-3">
            <p className="text-xl font-bold text-white">Date of birth</p>
            <p className="text-sm text-white">
              This will not be shown publicly. Confirm your own age.
            </p>
          </div>
          <div className="flex items-center gap-3 w-full">
            <div className="flex flex-col flex-1 border border-gray-300 py-4 px-2 rounded-md">
              <p className="text-white mb-1">Month</p>
              <select ref={monthRef} className="outline-none w-full bg-black text-white">
                <option value="" disabled hidden></option>
                {[
                  "January","February","March","April","May","June",
                  "July","August","September","October","November","December"
                ].map((m, i) => (
                  <option key={i} value={m} className="bg-black text-white">{m}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col border border-gray-300 py-4 px-1 w-[20%] rounded-md">
              <p className="text-white mb-1">Date</p>
              <select ref={dayRef} className="bg-black text-white outline-none">
                <option value="" disabled hidden></option>
                {new Array(31).fill(null).map((_, i) => (
                  <option key={i} value={i+1} className="bg-black text-white">{i+1}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col border border-gray-300 py-4 px-2 w-[30%] rounded-md">
              <p className="text-white mb-1">Year</p>
              <select ref={yearRef} className="bg-black text-white outline-none">
                <option value="" disabled hidden></option>
                {new Array(120).fill(null).map((_, i) => (
                  <option key={i} value={createYear(i)} className="bg-black text-white">
                    {createYear(i)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {dateOfBirthError && <p className="text-red-500 text-sm">{dateOfBirthError}</p>}
        </div>

        {/* Next Button */}
        <div className="flex justify-center w-[85%] mt-4">
          <button
            disabled={!isEmailValid || !isUserNameValid || disableNextButtton}
            className={`w-full rounded-2xl py-2 ${
              !isEmailValid || !isUserNameValid || disableNextButtton
                ? "bg-gray-400 cursor-not-allowed text-black"
                : "bg-white text-black cursor-pointer"
            }`}
            onClick={handleNext}
          >
            {disableNextButtton ? "Loading..." : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
