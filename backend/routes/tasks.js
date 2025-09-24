const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const auth = require("../middleware/auth");
router.use(auth);
router.post("/", async (req, res) => {
  const t = await Task.create(req.body);
  res.json({ success: true, task: t });
});
router.put("/:id", async (req, res) => {
  const t = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json({ success: true, task: t });
});
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});
router.get("/project/:projectId", async (req, res) => {
  const {
    page = 1,
    limit = 10,
    status,
    priority,
    deadlineFrom,
    deadlineTo,
  } = req.query;
  const filters = { projectId: req.params.projectId };
  if (status) filters.status = status;
  if (priority) filters.priority = priority;
  if (deadlineFrom || deadlineTo) {
    filters.deadline = {};
    if (deadlineFrom) filters.deadline.$gte = new Date(deadlineFrom);
    if (deadlineTo) filters.deadline.$lte = new Date(deadlineTo);
  }
  const skip = (page - 1) * limit;
  const total = await Task.countDocuments(filters);
  const items = await Task.find(filters)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));
  res.json({
    success: true,
    items,
    total,
    page: parseInt(page),
    limit: parseInt(limit),
  });
});
module.exports = router;
