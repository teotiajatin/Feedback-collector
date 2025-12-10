import requests

BASE_URL = "http://localhost:3000"
TIMEOUT = 30

def test_post_submit_invalid_email_format():
    url = f"{BASE_URL}/submit"
    headers = {
        "Content-Type": "application/json"
    }
    payload = {
        "name": "Test User",
        "email": "invalidemailformat.com",  # Missing '@'
        "message": "This is a test message with invalid email."
    }
    try:
        response = requests.post(url, json=payload, headers=headers, timeout=TIMEOUT)
    except requests.RequestException as e:
        assert False, f"Request failed: {e}"

    assert response.status_code == 400, f"Expected status code 400, got {response.status_code}"

    try:
        response_data = response.json()
    except ValueError:
        assert False, "Response is not valid JSON"

    assert "error" in response_data or "message" in response_data, "Response JSON missing error message"

test_post_submit_invalid_email_format()