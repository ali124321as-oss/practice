// file: model/PendingUserModel.js
const db = require("../database/db");
const { createHashOFPassword } = require("../hashPassword");

// CREATE pending_users table
const createPendingUsersTable = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS pending_users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(100) UNIQUE,
      name VARCHAR(100),
      date_of_birth DATE,
      short_token VARCHAR(50),
      expires_at DATETIME,
      isExpired TINYINT(1) DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  await db.query(sql);
};


// CREATE real users table
const createRealUserTable = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100),
      email VARCHAR(100) UNIQUE,
      date_of_birth DATE,
      password VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    
    );
  `;
  await db.query(sql);
};

// CREATE EVENT
const createDeleteExpiredUsersEvent = async () => {
  const sql = `
CREATE EVENT IF NOT EXISTS delete_old_expired_pending_users
ON SCHEDULE EVERY 1 HOUR
DO
  DELETE FROM pending_users
  WHERE isExpired = 1
    AND expires_at <= NOW() - INTERVAL 24 HOUR;

  `;
  await db.query(sql);
};
    
   const UpdateExpiredpendingUSers=async()=>{
                const sql = `
CREATE EVENT IF NOT EXISTS mark_expired_pending_users
ON SCHEDULE EVERY 1 MINUTE
DO
  UPDATE pending_users
  SET isExpired = 1
  WHERE expires_at <= NOW()
    AND isExpired = 0;


  `;
  await db.query(sql);    
   }

// INSERT pending user
const insertIntoPendingUser = async (name, email, dob, token, expires) => {
  const sql = `
    INSERT INTO pending_users (name, email, date_of_birth, short_token, expires_at)
    VALUES (?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      name = ?,
      date_of_birth = ?,
      short_token = ?,
      expires_at = ?
  `;

  const [result] = await db.query(sql, [
    name, email, dob, token, expires,
    name, dob, token, expires
  ]);
  return result;
};



const findUserBYEmail = async (email, token) => {
  try {
    const sql = `select * from pending_users where email=?`;
    const [result] = await db.query(sql, [email]);
    return result;
  } catch (error) {
    console.log("error", error);
  }
};

const storeUserDataInUserTable = async (token, email, password) => {
  const errors = {};

  // find by email ONLY
  const [rows] = await db.query(
    `SELECT name, email, date_of_birth, short_token
     FROM pending_users WHERE email = ?`,
    [email]
  );

  if (rows.length === 0) {
    errors.email = "Email is not valid";
    return errors;
  }

  const pendingUser = rows[0];

  // validate token
  if (pendingUser.short_token !== token) {
    errors.token = "Token is not correct";
    return errors;
  }

  // delete pending user
  const [deleted] = await db.query(
    `DELETE FROM pending_users WHERE email = ?`,
    [email]
  );

  if (deleted.affectedRows === 0) {
    errors.general = "Failed to delete pending user";
    return errors;
  }

  // insert into real users
  const hashedPassword = await createHashOFPassword(password);
  const [inserted] = await db.query(
    `INSERT INTO users (name, email, date_of_birth, password)
     VALUES (?, ?, ?, ?)`,
    [pendingUser.name, pendingUser.email, pendingUser.date_of_birth, hashedPassword]
  );

  if (inserted.affectedRows === 0) {
    errors.general = "Failed to insert user";
    
  }

   return errors;
 
};






const changePasswordInUserTable = async (email, newPassword) => {
  const sqlQuery = `update user set password=? where email=?
                 `;
  const hashedPassword = createHashOFPassword(newPassword);
  const [result] = db.query(sqlQuery, [hashedPassword, email]);
  return result;
};

const findUserUsingPasswordandEmailForLogin = async (email, password) => {
  const sqlQuery = `select * from users where email=?`;
  const [result] = await db.query(sqlQuery, [email]);
  return result;
};

const updateResendCodeINPendingUSer = async (email, newToken, expires_at) => {
  const findUserQuery = `SELECT * FROM pending_users WHERE email=?`;
  const [rows] = await db.query(findUserQuery, [email]);

  const sqlQuery = `UPDATE pending_users SET short_token=?, expires_at=? WHERE email=?`;
  const [updatedResult] = await db.query(sqlQuery, [newToken, expires_at, email]);

  return { rows, updatedResult };
};


module.exports = {
  createPendingUsersTable,
  createRealUserTable,
  createDeleteExpiredUsersEvent,
  insertIntoPendingUser,
  findUserBYEmail,
  storeUserDataInUserTable,
  changePasswordInUserTable,
  findUserUsingPasswordandEmailForLogin,
        updateResendCodeINPendingUSer,
        UpdateExpiredpendingUSers
};
