const express=require("express");
const dotenv=require("dotenv");
const userRoute=require("./routes/user.route");
const PORT = 3000;

dotenv.config();
const app = express();

app.use(express.json());
app.use("/api",userRoute);

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
