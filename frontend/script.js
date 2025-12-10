document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('feedbackForm');
  const messageContainer = document.getElementById('messageContainer');
  const feedbacksList = document.getElementById('feedbacksList');

  // Function to display messages
  function showMessage(text, type = 'success') {
    messageContainer.innerHTML = `<div class="message ${type}">${text}</div>`;

    // Auto-hide after 5 seconds
    setTimeout(() => {
      messageContainer.innerHTML = '';
    }, 5000);
  }

  // Function to clear form
  function clearForm() {
    form.reset();
  }

  // Function to format timestamp
  function formatTimestamp(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  // Function to display feedbacks
  function displayFeedbacks(feedbacks) {
    if (feedbacks.length === 0) {
      feedbacksList.innerHTML = '<div class="feedback-empty">No feedbacks yet. Be the first to submit!</div>';
      return;
    }

    // Sort by timestamp (newest first)
    const sortedFeedbacks = feedbacks.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    feedbacksList.innerHTML = sortedFeedbacks.map(feedback => `
      <div class="feedback-item">
        <div class="feedback-header">
          <div class="feedback-name">${escapeHtml(feedback.name)}</div>
          <div class="feedback-email">${escapeHtml(feedback.email)}</div>
        </div>
        <div class="feedback-message">${escapeHtml(feedback.message)}</div>
        <div class="feedback-timestamp">${formatTimestamp(feedback.timestamp)}</div>
      </div>
    `).join('');
  }

  // Function to escape HTML to prevent XSS
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Function to fetch and display feedbacks
  async function loadFeedbacks() {
    try {
      const response = await fetch('/feedbacks');
      if (response.ok) {
        const feedbacks = await response.json();
        displayFeedbacks(feedbacks);
      } else {
        feedbacksList.innerHTML = '<div class="feedback-empty">Error loading feedbacks. Please try again later.</div>';
      }
    } catch (error) {
      console.error('Error fetching feedbacks:', error);
      feedbacksList.innerHTML = '<div class="feedback-empty">Error loading feedbacks. Please check your connection.</div>';
    }
  }

  // Load feedbacks on page load
  loadFeedbacks();

  // Handle form submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      message: document.getElementById('message').value.trim()
    };

    // Client-side validation
    if (!formData.name || !formData.email || !formData.message) {
      showMessage('Please fill in all fields!', 'error');
      return;
    }

    if (!formData.email.includes('@')) {
      showMessage('Please enter a valid email address!', 'error');
      return;
    }

    // Disable submit button
    const submitBtn = form.querySelector('.submit-btn');
    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'Submitting...';

    try {
      // Send POST request to backend
      const response = await fetch('/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.status === 'success') {
        showMessage(data.message || 'Feedback submitted successfully!', 'success');
        clearForm();
        // Reload feedbacks to show the new one
        loadFeedbacks();
      } else {
        showMessage(data.message || 'Failed to submit feedback. Please try again.', 'error');
      }
    } catch (error) {
      console.error('Error submitting feedback:', error);
      showMessage('Network error. Please check your connection and try again.', 'error');
    } finally {
      // Re-enable submit button
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = 'Submit Feedback';
    }
  });
});
