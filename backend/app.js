const express=require("express");
const dotenv=require("dotenv");
const userRoute=require("./routes/user.route");
const boookRoute=require("./routes/book.route");
const groupRoute=require("./routes/group.route");
const cors = require('cors');


const PORT = 5000;
const db = require('./models');


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api",userRoute);
app.use("/api",boookRoute);
app.use("/api",groupRoute);


// Sync DB & start server
db.sync().then(() => {
  app.listen(PORT, () => console.log('🚀Server running on http://localhost:5000'));
});

