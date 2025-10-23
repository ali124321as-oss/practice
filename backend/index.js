// index.js
const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const db = require("../backend/database/db");
const UserRouter = require("../backend/Routes/userRoutes");
const {
  executeAllSchemasAndEvents,
} = require("./createAllSchemas/createAllSchemas");
const {
  AuthentictionmiddleWare,
} = require("./AuthentictionmiddleWare/AuthenticationMiddleware");
const { checkAuth } = require("./auth/auth");

const app = express();
const port = process.env.PORT;

console.log("index.js is running...");

// ===== MIDDLEWARE =====
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

executeAllSchemasAndEvents()
  .then(() => console.log("DB tables and events setup completed"))
  .catch((err) => console.error("DB tables and events setup completed", err));

// ===== ROUTES =====
app.use("/api/check/auth", AuthentictionmiddleWare, checkAuth);
app.use("/api", UserRouter);

// ===== START SERVER =====
app.listen(port, () => {
  console.log(` Server started on port ${port}`);
});
