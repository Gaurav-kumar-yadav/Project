const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const auth = require("../middleware/auth");
router.use(auth);
router.post("/", async (req, res) => {
  const payload = { ...req.body, owner: req.user.id };
  const p = await Project.create(payload);
  res.json({ success: true, project: p });
});
router.get("/", async (req, res) => {
  const projects = await Project.find({ owner: req.user.id }).sort({
    createdAt: -1,
  });
  res.json({ success: true, projects });
});
router.delete("/:id", async (req, res) => {
  await Project.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
  res.json({ success: true });
});
module.exports = router;
