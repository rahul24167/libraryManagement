const express=require("express");
const dotenv=require("dotenv");
const userRoute=require("./routes/user.route");
const boookRoute=require("./routes/book.route");
const groupRoute=require("./routes/group.route");

const PORT = 3000;
const db = require('./models');


dotenv.config();
const app = express();

app.use(express.json());
app.use("/api",userRoute);
app.use("/api",boookRoute);
app.use("/api",groupRoute);


// Sync DB & start server
db.sync().then(() => {
  app.listen(3000, () => console.log('🚀Server running on http://localhost:3000'));
});

