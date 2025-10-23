    const checkAuth=(req,res)=>{
                   
   return res.json({
       msg:"you are not logged in",
    isLoggedIn:false
   })
            
    }

    module.exports={
             checkAuth
    }
