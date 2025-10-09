const router = require("express").Router();
const { Group, User } = require("../models");
const verifyToken = require("../middleware/authMiddleware");
const { Op } = require('sequelize');

// Create group
router.post("/createGroup",verifyToken, async (req, res) => {
  try {
    const { title, name, adminName } = req.body;

    let imageUrl = null;

    if (req.file) {
      const fileName = `${Date.now()}_${req.file.originalname}`;

      // Upload file to Supabase Storage
      const { data, error } = await supabase.storage
        .from("dummybucket")
        .upload(fileName, req.file.buffer, {
          contentType: req.file.mimetype,
          upsert: false,
        });

      if (error) throw error;

      // Get the public URL correctly
      const { data: publicData } = supabase.storage
        .from("dummybucket")
        .getPublicUrl(fileName);

      imageUrl = publicData.publicUrl; 
      console.log("Public URL:", imageUrl);
    }
    const group = await Group.create({ title, name, adminName, photo:imageUrl });
    res.status(201).json({ message: "Group created", group });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create group" });
  }
});

// Get all groups with members
router.get("/getGroups",verifyToken, async (req, res) => {
  try {
const groups = await Group.findAll();
res.status(200).json(groups);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch groups" });
  }
});

router.get("/getGroupName/:id",verifyToken, async (req, res) => {
  try {
const user = await User.findOne({
  where: {id:req.params.id},
  attributes: ["groupId"]
});
const group = await Group.findOne({
  where: { id: user.groupId },
  attributes: ["title"] 
});
 console.log(group);
 console.log(user);
    res.status(200).json(group);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err });
  }
});


router.get("/getGroupUsers/:id",verifyToken, async (req, res) => {
  try {
   const users = await User.findAll({
      where: { groupId: req.params.id }, // ✅ filter by groupId
                  // ✅ only return the name field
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
