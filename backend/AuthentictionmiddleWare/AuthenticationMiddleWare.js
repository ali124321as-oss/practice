     
   
           const jwt=require("jsonwebtoken")
const { validateTokenOFUser } = require("./createToken")
                 
     const AuthentictionmiddleWare=(req,res,next)=>{
               
   try {
     const token=req.cookies?.loginToken;
    const loginSecret =process.env.loginSecret
                   if(!token){
                         return res.json({
                               isLoggedIn:false,
                               msg:"you are not logged in"
                         })
                   }   
                      
                    const decoded=validateTokenOFUser(loginSecret,token)
                          
                   req.user=decoded
                      next()
   } catch (error) {
           console.log("erroor",error);
           
             return res.json({
                   msg:"you are not logged in ",
                       isLoggedIn:false
             })
   }
                       

     }

         module.exports={
                 AuthentictionmiddleWare
         }
