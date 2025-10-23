const jwt = require("jsonwebtoken");


function CreateTokenOFUser(user,secret,) {
  const payload = {
    id: user.id,
       name:user.name,
    email: user.email,
    dateOFBirth:user.date_of_birth,
    createdAt:user.created_at
      
  };

  const token = jwt.sign(payload, secret,{
       expiresIn:"15d"
  });
  return token;
}

function validateTokenOFUser(token,secret) {
  try {
    const payload = jwt.verify(token, secret);
    return payload;
  } catch (err) {
    return null;
  }
}

module.exports = {
  CreateTokenOFUser,
  validateTokenOFUser,
};
