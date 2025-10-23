// ShowResendPOpup.jsx
import { useDispatch, useSelector } from "react-redux";
import { setEmailMSg, showResendPOPupForResendEmail } from "../redux/slice";
import api from "../api";

const ShowResendPOpup = () => {
  const dispatch = useDispatch();
          const userEmail=useSelector((state)=>{
                    return state.user.userEmail
          })
  const resendCode = async (email) => {
    const responce = await api.post("/signup/sendAgain", {
      email,
    });
    return await responce.data;
  };
  const handleResend = async () => {
    console.log("before api call");
    
    const responce = await resendCode(userEmail);
           console.log("resend req  gone");
           
    console.log("responce", responce);

    if (responce.success) {
      dispatch(setEmailMSg("we have again sent you code  "));
    }
    dispatch(showResendPOPupForResendEmail(false));
  };

  return (
    <div className="bg-black/90 text-white px-4 py-2 rounded-lg flex gap-3 items-center flex-col">
      <span>Resend email?</span>
      <button
        onClick={() => {
               console.log("ddjddjddjdj");
               
          handleResend();
        }}
        className=" cursor-pointer hover:bg-gray-400 w-full py-1"
      >
        Resend
      </button>
      <button
        onClick={() => dispatch(showResendPOPupForResendEmail(false))}
        className=" hover:bg-gray-400 cursor-pointer w-full py-1"
      >
        Cancel
      </button>
    </div>
  );
};

export default ShowResendPOpup;
