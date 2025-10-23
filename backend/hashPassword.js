   const bcrypt=require("bcrypt")

         const createHashOFPassword=async(userPassword)=>{
    const saltRounds=10
       const  salt= await bcrypt.genSalt(saltRounds)
           const hashedPassword= await bcrypt.hash(password,salt)
                   return hashedPassword;

         }

            const compareHashPAssword=(userPassword,dbHashedPAssword)=>{
                 const isMathed=bcrypt.compare(userPassword,dbHashedPAssword)  
                    return isMathed;
            }
             
              module.exports={
                       createHashOFPassword,
                          compareHashPAssword
              }