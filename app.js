
const express = require("express");
const app = express();

const DataBaseConnection = require("./app/config/dbcon");
DataBaseConnection();

app.use(express.json());
app.use(express.urlencoded({extended:true}))


const productRoute = require("./app/routes/productRoute");
app.use(productRoute);

const port = process.env.PORT || 4003;
app.listen(port, (error) => {
  if (error) {
    console.log("Unable to run the server!");
  } else {
    console.log(`Server is running on port ${port}`);
  }
});
