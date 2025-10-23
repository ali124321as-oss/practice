import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user", //  always include name (used internally)
  initialState: {
    isShowSignupForm: false,
    isShowLoginForm:false,
      userEmail:"",
      isShowSendCodePage:false,
      isShowpasswordPage:false,
           isShowResendPOpup:false,
               isAuthenticated:false,
               emailMsg:""
   
        
  },

  reducers: {
    showSignUpForm: (state, action) => {
      state.isShowSignupForm = action.payload;
    },
    
       showLoginForm: (state, action) => {
      state.isShowLoginForm= action.payload;
    },
       setUserEmail:(state,action)=>{
                  state.userEmail=action.payload.toLowerCase()
       },
         
             showSendCodePage:(state,action)=>{
                         state.isShowSendCodePage=action.payload
             },
                ShowPasswordPage:(state,action)=>{
                         state.isShowpasswordPage=action.payload
                },
                      showResendPOPupForResendEmail:(state,action)=>{
                          state.isShowResendPOpup=action.payload
                      },

                      setEmailMSg:(state,action)=>{
                                  state.emailMsg=action.payload
                      }

                         

          
  },
});

//     Export all action creators
export const { showSignUpForm,showLoginForm,setUserEmail,showSpinner,showSendCodePage,ShowPasswordPage,showResendPOPupForResendEmail,setEmailMSg} = userSlice.actions;

// Export reducer as default
export default userSlice.reducer;
