const {
  createRealUserTable,
  createPendingUsersTable,
  createDeleteExpiredUsersEvent,
  UpdateExpiredpendingUSers
} = require("../model/UserModel");

const createAllSchemas = async () => {
  try {
    await createPendingUsersTable();
    await createRealUserTable();

    console.error(" MySQL EVENT ensured (delete_expired_pending_users)");
  } catch (err) {
    console.error(" Failed to create tables:", err);
  }
};

const createAllEvents = async () => {
  try {
    await UpdateExpiredpendingUSers();
    await createDeleteExpiredUsersEvent();
  } catch (error) {
          console.error("Failed to create all events a:", error);
  }
};

const executeAllSchemasAndEvents = async () => {
  try {
    await createAllSchemas();
    await createAllEvents();
  } catch (error) {
       console.error("Failed to create all events and schemas:",error);
  }
};

module.exports = {
  executeAllSchemasAndEvents,
};
