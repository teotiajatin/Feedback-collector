import requests

BASE_URL = "http://localhost:3000"
TIMEOUT = 30

def test_post_submit_valid_feedback():
    url = f"{BASE_URL}/submit"
    headers = {"Content-Type": "application/json"}
    payload = {
        "name": "John Doe",
        "email": "johndoe@example.com",
        "message": "This is a test feedback message."
    }
    try:
        response = requests.post(url, json=payload, headers=headers, timeout=TIMEOUT)
        assert response.status_code == 200, f"Expected status code 200 but got {response.status_code}"
        json_response = response.json()
        assert isinstance(json_response, dict), "Response is not a JSON object"
        assert "message" in json_response, "Response JSON does not contain 'message'"
        assert "success" in json_response["message"].lower(), "Response message does not indicate success"
    except requests.exceptions.RequestException as e:
        assert False, f"Request failed: {e}"

test_post_submit_valid_feedback()