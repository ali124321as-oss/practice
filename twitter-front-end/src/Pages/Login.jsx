import React from 'react'
import "./Css/SignUP.css";
import { showLoginForm, showSignUpForm,} from '../redux/slice';
import { useDispatch } from 'react-redux';
          import twitter_logo from "../assets/twitter-logo.png"
    import api from '../api';

               
        
const Login = () => {
     const dispatch=useDispatch()
          const [password, setpassword] = useState("")
              const [email, setemail] = useState("")
                               const verifyLogins=async(email,password)=>{

                                                   const responce=await api.post(`/login`,{
                                                              
                                                          email,password
                                                   },{
                                                         
                                                   })
                                                         return responce.data
                               }

                             const handleNext=async(email,password)=>{
                                      const responce= await  verifyLogins()
                                             console.log("responce :",responce);
                                              
                                                    if (responce.success) {
                                                       console.log("logins are valid");
                                                              
                                                       
                                                    }
                             }
          
  return (
 <div class="signup-box bg-black/80 max-w-[70%] w-[500px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white rounded-2xl shadow-lg p-6">
  <div class="flex w-[50%] justify-between items-center mb-6">
    <p class="text-xl font-bold cursor-pointer text-white" onClick={()=>{
                   dispatch(showLoginForm(false))
    }}>X</p>
    <img src={twitter_logo} class="h-15" alt="" />
  </div>

  <div class="w-full flex items-center justify-center gap-10 flex-col">
    <h1 class="font-bold text-2xl text-white">Login to your account</h1>

    <div class="flex flex-col w-[85%]">
      <div class="flex justify-between w-full border border-gray-400 p-2 rounded-md mb-2">
        <div class="flex flex-col w-full">
          <p class="text-white">Email</p>
          <input type="text" class="w-[50%] text-white border-none outline-none bg-transparent" />
        </div>
      </div>
      <p class="text-red-500 text-sm"></p>
    </div>

    <div class="flex flex-col w-[85%]">
      <div class="flex flex-col w-full border border-gray-400 p-2 rounded-md mb-2">
        <p class="text-white">Password</p>
        <input type="text" class="w-[50%] text-white border-none outline-none bg-transparent ml-2" />
      </div>
      <p class="text-red-500 text-sm"></p>
    </div>

   

    <div class="flex justify-center w-[85%] items-center mt-4">
      <button class="w-full rounded-2xl py-2 bg-white text-black cursor-pointer">
      Login
      </button>
    </div>
    
    <div class="flex justify-center w-[85%] items-center mt-4">
      <button class="w-full rounded-2xl py-2 bg-white text-black cursor-pointer">
        forgot Password
      </button>
    </div>
    <div class="flex justify-center w-[85%] items-center mt-4">
            <p>Dont have an Account?</p>
      <button class="  py-2 text-blue-400 cursor-pointer hover:underline "   onClick={()=>{
               
              dispatch(showLoginForm(false))
                    dispatch(showSignUpForm(true))
      }}>
    Signup
      </button>
    </div>
  </div>
</div>

  )
}

export default Login