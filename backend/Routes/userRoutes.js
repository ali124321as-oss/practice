const{handleUserSignUP,handleUserLogin,verifyUserByEmailAndToken, resendCodeToUserInbox, SaveUserDatapermanenetly}=require("../AllControllers/userController")
           const {
  validateName,
  validateEmail,
  validatePassword,
  validateDateOfBirth,
  validationMiddleware,
} = require("../allValidations/allValidation");
                                  
   const express=require("express")
     const  UserRouter=express.Router()

       UserRouter.post("/signup/verifyCode",verifyUserByEmailAndToken)
      UserRouter.post("/signup/sendAgain",resendCodeToUserInbox)
              UserRouter.post("/createAccount",SaveUserDatapermanenetly)
      UserRouter.post("/signup",[
          validateName("name"),
  validateEmail("email"),
  validateDateOfBirth("dateOfBirth"),
      ],validationMiddleware,handleUserSignUP)
        UserRouter.post("/login",handleUserLogin)
           
         
    


         module.exports=UserRouter
    