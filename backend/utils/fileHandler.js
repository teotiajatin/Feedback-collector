const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/feedbacks.json');

/**
 * Read all feedbacks from JSON file
 * @returns {Promise<Array>} Array of feedback objects
 */
async function readFeedbacks() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist or is empty, return empty array
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

/**
 * Write feedbacks to JSON file
 * @param {Array} feedbacks - Array of feedback objects
 * @returns {Promise<void>}
 */
async function writeFeedbacks(feedbacks) {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(feedbacks, null, 2), 'utf8');
  } catch (error) {
    throw error;
  }
}

/**
 * Add a new feedback to the file
 * @param {Object} feedback - Feedback object to add
 * @returns {Promise<Object>} Added feedback with generated ID
 */
async function addFeedback(feedback) {
  const feedbacks = await readFeedbacks();

  // Generate ID (last ID + 1, or 1 if empty)
  const newId = feedbacks.length > 0
    ? Math.max(...feedbacks.map(f => f.id)) + 1
    : 1;

  const newFeedback = {
    id: newId,
    ...feedback,
    timestamp: new Date().toISOString()
  };

  feedbacks.push(newFeedback);
  await writeFeedbacks(feedbacks);

  return newFeedback;
}

module.exports = {
  readFeedbacks,
  writeFeedbacks,
  addFeedback
};
