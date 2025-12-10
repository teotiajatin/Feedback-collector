const { readFeedbacks, addFeedback } = require('../utils/fileHandler');

/**
 * Submit new feedback
 */
async function submitFeedback(req, res) {
  try {
    const { name, email, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        status: 'error',
        message: 'All fields (name, email, message) are required!'
      });
    }

    // Trim whitespace
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      return res.status(400).json({
        status: 'error',
        message: 'Fields cannot be empty!'
      });
    }

    // Email validation - check if contains @
    if (!trimmedEmail.includes('@')) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid email format!'
      });
    }

    // Add feedback
    const newFeedback = await addFeedback({
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage
    });

    console.log(`New feedback received from ${trimmedName}`);
    console.log('Feedback stored successfully in data/feedbacks.json');

    res.status(200).json({
      status: 'success',
      message: 'Feedback submitted successfully!',
      data: newFeedback
    });
  } catch (error) {
    console.error('Error submitting feedback:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error. Please try again later.'
    });
  }
}

/**
 * Get all feedbacks
 */
async function getAllFeedbacks(req, res) {
  try {
    const feedbacks = await readFeedbacks();
    res.status(200).json(feedbacks);
  } catch (error) {
    console.error('Error fetching feedbacks:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error. Please try again later.'
    });
  }
}

module.exports = {
  submitFeedback,
  getAllFeedbacks
};
