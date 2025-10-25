import Content from "../models/Content.js";

// ✅ Create new content
export const createContent = async (req, res) => {
  try {
    const content = await Content.create(req.body);
    res.status(201).json({ success: true, data: content });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ✅ Get all content (with filters)
export const getAllContent = async (req, res) => {
  try {
    const query = {};

    if (req.query.niche) query.niche = req.query.niche;
    if (req.query.platform) query.platform = req.query.platform;
    if (req.query.status) query.status = req.query.status;
    if (req.query.q)
      query.$or = [
        { title: new RegExp(req.query.q, "i") },
        { caption: new RegExp(req.query.q, "i") },
        { hashtags: { $in: [new RegExp(req.query.q, "i")] } },
      ];

    const contents = await Content.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: contents.length, data: contents });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Update content
export const updateContent = async (req, res) => {
  try {
    const content = await Content.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!content)
      return res.status(404).json({ success: false, message: "Content not found" });
    res.json({ success: true, data: content });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ✅ Delete content
export const deleteContent = async (req, res) => {
  try {
    const content = await Content.findByIdAndDelete(req.params.id);
    if (!content)
      return res.status(404).json({ success: false, message: "Content not found" });
    res.json({ success: true, message: "Content deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ✅ Dashboard Stats
export const getStats = async (req, res) => {
  try {
    const total = await Content.countDocuments();
    const byStatus = await Content.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);
    const upcoming = await Content.find({
      scheduledAt: { $gte: new Date() },
    })
      .sort({ scheduledAt: 1 })
      .limit(5)
      .select("title scheduledAt");

    res.json({
      success: true,
      total,
      byStatus,
      upcoming,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
