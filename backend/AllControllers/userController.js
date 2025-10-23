const db = require("../database/db");

const {
  createUserIfNotExist,
  createDeleteExpiredUsersEvent,
  insertIntoPendingUser,
  findUserBYEmail,
  storeUserDataInUserTable,
  changePasswordInUserTable,
  findUserUsingPasswordandEmailForLogin,
       updateResendCodeINPendingUSer
} = require("../model/UserModel");
const loginSecret =process.env.loginSecret
const { v4 } = require("uuid");
const {
  CreateTokenOFUser,
  validateTokenOFUser,
} = require("../AuthentictionmiddleWare/createToken");
const { sendEmail } = require("../sendMail/sendEmail");
const { compareHashPAssword } = require("../hashPassword");
    
const handleUserSignUP = async (req, res) => {
  try {
    const { name, email, dateOfBirth } = req.body;
      console.log("email",email);
      
    const errors = {};
                  const sqlQuery=`select * from users where email=? `  

    const [existingRealUsers] = await db.query(sqlQuery,[email]);
    if (existingRealUsers.length> 0) {

      errors.emailError = "Email already registered";
      return res.json({ errors, data: null, success:false});
    }

    // Generate 6-character verification token
    const shortToken = v4().replace(/-/g, "").slice(0, 8);

    await sendEmail(name, email, shortToken);
const expiresAt = new Date(Date.now() + 20 * 60 * 1000); //correct

    const result = await insertIntoPendingUser(
      name,
      email,
      dateOfBirth,
      shortToken,
      expiresAt
    );
       
    if (result.affectedRows >0) {
      return res.status(200).json({
        msg: "Verification code sent to your email please check your inbox",
             success:true,
                      
      });
    }
  } catch (error) {
    console.error("error",error);
    return res
      .status(500)
      .json({ msg: "Something went wrong", errors: null, data: null });
  }
};

const verifyUserByEmailAndToken = async (req, res) => {
          console.log("req came ");
               console.log(req.body.email);
               
                   console.log(req.body.token);
          let  success = false;   
        if (!req.body?.email) {
                 return   res.json({
    success,
      msg: "please enter email",
    }); 
        }if (!req.body?.token) {
                  return   res.json({
    success,
      msg: "please enter short token",
    });
        }
      try {
             console.log("request has came to backend");
             
        const { email, token } = req.body;

  const result = await findUserBYEmail(email);
  if (result.length == 0) {

    return res.json({
    success,
      msg: "email is incorrect please enter valid email",
    });
  }

 const dbCode = String(result[0].short_token);

if (token !== dbCode) {
  
    return res.json({
      success,
      msg: "code is incorrect please enter valid code",
    });
  }
  success = true;

  if (success) {
    return res.json({
      success,
      msg: "user email exists",
    });
  }
      } catch (error) {
               console.log("request has come to backend");
                     console.log(error);
                     
        success=false
               return res.send({
                      msg:"some thing went wrong",
                      success

               })
      }
};

const SaveUserDatapermanenetly = async () => {
  const {email,password } = req.body;
  const resultErrors = await storeUserDataInUserTable(email,password);

  if (resultErrors.length > 0) {
    return res.status(500).json({
          resultErrors,
          success:false
    });
  } else {
    return res.status(201).json({
      errors: resultErrors,
        success:true,
      msg: "you account has iscreated successfully",
    });
  }
};

const createNewPasswordIFUserForget = async (req, res) => {
  const [email, newPassword] = req.body;
  const result = await changePasswordInUserTable(email, newPassword);
  if (result.affectedRows == 0) {
    return res.status(404).json({
      msg: "your email is incorrect",
    });
  }

  return res.status(200).json({
    msg: "password is updated successfully",
  });
};

const handleUserLogin = async (req, res) => {
  const { email, password } = req.body;
  const result = await findUserUsingPasswordandEmailForLogin();
  if (result.length == 0) {
    return res.status(404).json({
      error: "oops not found",
      msg: "your Email is incorrect",
      isLoggedIn: false,
    });
  }
  
        const isMathched=await compareHashPAssword(result[0].password,password)
                              
  if (!isMathched) {
    return res.status(404).json({
      error: "oops not found",
      msg: "your password is incorrect",
      isLoggedIn: false,
    });
  }

  const token = CreateTokenOFUser(loginSecret, result[0]);
  res.cookie("loginToken", token, {
    httpOnly: true,
    secure: false,
    sameSite: "None",
    maxAge: 15 * 24 * 60 * 60 * 1000, // 15 days
  });

  return {
    msg: "successfuly logged in ",
    isLoggedIn: true,
  };
};

   const resendCodeToUserInbox=async(req,res)=>{
         console.log("resend req reached");
         
            console.log("email",req.body.email);
            
          if (!req.body.email) {
                      return  res.status(404).json({
                                  msg:"please enter email",
                                success:false
                           })        
          }
        try {
            const {email}=req.body
        const newShortToken = v4().replace(/-/g, "").slice(0, 8);
        const expiresAt = new Date(Date.now() + 20 * 60 * 1000); //correct
            const {rows,updatedResult}=await updateResendCodeINPendingUSer(email,newShortToken,expiresAt)
                 if (updatedResult.affectedRows==0||rows.length==0) {
                           return  res.status.json({
                                  msg:"email is not not correct please enter valid email",
                                success:false
                           })
                 };
            
                     

                         await sendEmail(rows[0].name,email,newShortToken);    
                     

                           return res.status(201).json({
                                   success:true,
                                    msg:`${rows[0].name} we have again sent verification to your email use recent code`
                           })
        } catch (error) {
                console.log(error);
                
        }
              
        
              
   }

module.exports = {
  handleUserSignUP,
  handleUserLogin,
  verifyUserByEmailAndToken,
  SaveUserDatapermanenetly,
    createNewPasswordIFUserForget,
          resendCodeToUserInbox
};
