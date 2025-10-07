const router=require("express").Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


router.post("/createUser", async (req, res) => {
  try {
    const { name, email,age,password } = req.body;
    const user = await prisma.user.create({
      data: { name, email,age,email,password },
    });
    res.status(201).json({ message: "User created", user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create user" });
  }
});

router.get("/getUsers", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

module.exports=router;