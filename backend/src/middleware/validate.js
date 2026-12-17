import mongoose from 'mongoose';

export const validateIncidentId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, error: 'Invalid incident ID format' });
  }
  next();
};

export const validateIncidentBody = (req, res, next) => {
  const { title, description } = req.body;

  if (title && (title.length < 3 || title.length > 100)) {
    return res.status(400).json({
      success: false,
      error: 'Title must be between 3 and 100 characters'
    });
  }

  if (description && description.length > 1000) {
    return res.status(400).json({
      success: false,
      error: 'Description must not exceed 1000 characters'
    });
  }

  next();
};