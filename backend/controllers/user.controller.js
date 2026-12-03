import User from "../models/user.model.js";
import uploadOnCloudinary from "../config/cloudinary.js";

export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.error("Get current user failed:", error);
    return res.status(500).json({ message: "Could not retrieve the current user." });
  }
};

export const updateAssistant = async (req, res) => {
  try {
    const updates = {};
    const { assistantName, imageUrl } = req.body;

    if (typeof assistantName === "string") {
      const trimmedName = assistantName.trim();
      if (!trimmedName) {
        return res.status(400).json({ message: "Assistant name cannot be empty." });
      }
      updates.assistantName = trimmedName;
    }

    if (req.file) {
      updates.assistantImage = await uploadOnCloudinary(req.file.path);
    } else if (typeof imageUrl === "string" && imageUrl.trim()) {
      updates.assistantImage = imageUrl.trim();
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Provide an assistant name or image." });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { $set: updates },
      { new: true, runValidators: true },
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.error("Update assistant failed:", error);
    return res.status(500).json({ message: "Could not update the assistant." });
  }
};