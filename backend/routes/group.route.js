const router = require("express").Router();
const { Group, User } = require("../models");
const verifyToken = require("../middleware/authMiddleware");
const { Op } = require('sequelize');

// Create group
router.post("/createGroup",verifyToken, async (req, res) => {
  try {
    const { title, name, adminName, photo } = req.body;
    const group = await Group.create({ title, name, adminName, photo });
    res.status(201).json({ message: "Group created", group });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create group" });
  }
});

// Get all groups with members
router.get("/getGroups",verifyToken, async (req, res) => {
  try {
    const groups = await Group.findAll({ include: User });
    res.status(200).json(groups);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch groups" });
  }
});


router.get("/getGroupUsers/:id",verifyToken, async (req, res) => {
  try {
   const users = await User.findAll({
      where: { groupId: req.params.id }, // ✅ filter by groupId
      attributes: ["name"],               // ✅ only return the name field
    });    res.status(200).json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch groups" });
  }
});


router.get("/addUserGroup/:id",verifyToken, async (req, res) => {
  try {
    const{groupId, userId}=req.body;
    const userDetails = await User.findOne({ where: { id: userId } });
    if (!userDetails) {
      return res.status(404).json({ error: "User not found" });
    }

    userDetails.groupId=groupId;
    userDetails.save();
    res.status(200).json(groups);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch group Data" });
  }
});


module.exports = router;
