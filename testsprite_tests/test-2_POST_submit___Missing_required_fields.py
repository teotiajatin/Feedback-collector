import requests

BASE_URL = "http://localhost:3000"

def test_post_submit_missing_required_fields():
    url = f"{BASE_URL}/submit"
    headers = {
        "Content-Type": "application/json"
    }
    # Missing all fields
    payloads = [
        {},  # no fields at all
        {"name": "John Doe"},  # missing email, message
        {"email": "john@example.com"},  # missing name, message
        {"message": "This is feedback"},  # missing name, email
        {"name": "John Doe", "email": "john@example.com"},  # missing message
        {"name": "John Doe", "message": "This is feedback"},  # missing email
        {"email": "john@example.com", "message": "This is feedback"},  # missing name
    ]

    for payload in payloads:
        try:
            response = requests.post(url, json=payload, headers=headers, timeout=30)
        except requests.RequestException as e:
            assert False, f"Request failed: {e}"

        assert response.status_code == 400, f"Expected 400 but got {response.status_code} for payload: {payload}"
        try:
            json_response = response.json()
        except ValueError:
            assert False, "Response is not a valid JSON"

        assert "error" in json_response or "message" in json_response, f"Error message not found in response: {json_response}"
        # error message should be a non-empty string
        if "error" in json_response:
            assert isinstance(json_response["error"], str) and json_response["error"].strip() != ""
        if "message" in json_response:
            assert isinstance(json_response["message"], str) and json_response["message"].strip() != ""

test_post_submit_missing_required_fields()