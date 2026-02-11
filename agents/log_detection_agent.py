import json

def analyze_logs():
    with open("output/test_result.json", "r") as file:
        test_result = json.load(file)

    analysis = {
        "test_name": test_result["test_name"],
        "status": test_result["status"]
    }

    if test_result["status"] == "PASS":
        analysis["message"] = "Test passed successfully. No errors detected."

    else:
        reason = test_result["reason"].lower()

        if "element" in reason:
            analysis["failure_type"] = "Element Not Found"
            analysis["possible_reason"] = "UI element locator may have changed"

        elif "timeout" in reason:
            analysis["failure_type"] = "Timeout"
            analysis["possible_reason"] = "Application response is slow"

        elif "login" in reason:
            analysis["failure_type"] = "Authentication Failure"
            analysis["possible_reason"] = "Invalid credentials or login issue"

        else:
            analysis["failure_type"] = "Unknown Error"
            analysis["possible_reason"] = "Needs manual investigation"

    with open("output/log_analysis.json", "w") as file:
        json.dump(analysis, file, indent=4)

    print("✅ Log Detection Agent completed.")
    print(analysis)


if __name__ == "__main__":
    analyze_logs()
