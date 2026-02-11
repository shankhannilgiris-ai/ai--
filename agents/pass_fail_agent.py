import subprocess
import json

def run_test_and_capture_result():
    try:
        result = subprocess.run(
            ["python", "automation/login_test.py"],
            capture_output=True,
            text=True,
            timeout=60
        )

        output = result.stdout.lower()

        if "test passed" in output:
            status = "PASS"
            reason = "Login successful and dashboard verified"
        else:
            status = "FAIL"
            reason = "Login failed or dashboard not found"

    except Exception as e:
        status = "FAIL"
        reason = str(e)

    test_result = {
        "test_name": "Login Test",
        "status": status,
        "reason": reason
    }

    with open("output/test_result.json", "w") as file:
        json.dump(test_result, file, indent=4)

    print("✅ Pass/Fail Agent completed.")
    print(test_result)


if __name__ == "__main__":
    run_test_and_capture_result()
