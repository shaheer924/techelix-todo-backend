const app = require("./app");
const constants = require("./constants/constants");
const connectDB = require("./config/database");

const PORT = constants.PORT || 3000
connectDB().then(()=> {
  console.log("Database Connected Successfully")
  app.listen(PORT, () => {
    console.log(`Server started on ${PORT}`);
  });
}).catch(error => {
  console.log("Error in starting server", error)
}) 

