require("dotenv").config();
const express = require("express");
const app = express();
const port = process.env.PORT;
const { main } = require("./config/dbConnection");
const cors = require("cors");
const cookieParser = require("cookie-parser");

app.use(cors({
  origin: `${process.env.CLIENT_URL}`, // Allow your frontend origin
  credentials: true,               // Allow cookies/headers if you're using them
}));

app.use(cookieParser());


app.use(express.json());

const mainRoutes = require("./routes/routes");
app.use("/", mainRoutes);

main().then(() => {
  app.listen(port, () => {
    console.log(`server is listening on port: ${port}`);
  });
});
