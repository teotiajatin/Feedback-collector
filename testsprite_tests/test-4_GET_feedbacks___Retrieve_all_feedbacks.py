import requests
import time

BASE_URL = "http://localhost:3000"
HEADERS = {"Content-Type": "application/json"}
TIMEOUT = 30

def test_get_all_feedbacks():
    # Step 1: Submit some valid feedbacks to ensure data exists
    feedbacks_to_submit = [
        {"name": "Alice", "email": "alice@example.com", "message": "Great product!"},
        {"name": "Bob", "email": "bob@example.com", "message": "Needs improvement."}
    ]
    created_feedback_ids = []

    try:
        for feedback in feedbacks_to_submit:
            response = requests.post(f"{BASE_URL}/submit", json=feedback, headers=HEADERS, timeout=TIMEOUT)
            assert response.status_code == 200, f"Expected 200 but got {response.status_code} on feedback submission"
            resp_json = response.json()
            # Assuming response contains some indicator of success - no id returned in PRD, so no id captured

        # Step 2: Retrieve all feedbacks
        response = requests.get(f"{BASE_URL}/feedbacks", headers=HEADERS, timeout=TIMEOUT)
        assert response.status_code == 200, f"Expected 200 but got {response.status_code} on get feedbacks"

        resp_json = response.json()
        assert isinstance(resp_json, list), f"Expected response to be a list but got {type(resp_json)}"
        if len(resp_json) > 0:
            for fb in resp_json:
                assert isinstance(fb, dict), "Each feedback should be a dict"
                assert "id" in fb, "Feedback should have 'id'"
                assert "name" in fb, "Feedback should have 'name'"
                assert "email" in fb, "Feedback should have 'email'"
                assert "message" in fb, "Feedback should have 'message'"
                assert "timestamp" in fb, "Feedback should have 'timestamp'"
                assert isinstance(fb["name"], str) and fb["name"], "'name' should be non-empty string"
                assert isinstance(fb["email"], str) and "@" in fb["email"], "'email' should be valid string containing '@'"
                assert isinstance(fb["message"], str) and fb["message"], "'message' should be non-empty string"
                assert isinstance(fb["timestamp"], str) and fb["timestamp"], "'timestamp' should be non-empty string"
    finally:
        # No delete endpoint described, so cannot clean up created feedbacks
        pass

test_get_all_feedbacks()