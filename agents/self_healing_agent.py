import json
import os

def self_heal():
    with open("output/log_analysis.json", "r") as file:
        log_data = json.load(file)

    report = {
        "action": "No healing required"
    }

    # Heal only if element failure
    if log_data.get("failure_type") == "Element Not Found":
        script_path = "automation/login_test.py"

        with open(script_path, "r") as file:
            script = file.read()

        # Simple self-healing: replace old locator with fallback
        if "loginBtn" in script:
            script = script.replace(
                'By.ID, "loginBtn"',
                'By.XPATH, "//button[contains(text(), \'Login\')]"'
            )

            with open(script_path, "w") as file:
                file.write(script)

            report = {
                "action": "Self-healing applied",
                "fix": "Replaced ID locator with XPath text-based locator"
            }

    with open("output/self_healing_report.json", "w") as file:
        json.dump(report, file, indent=4)

    print("✅ Self-Healing Agent completed.")
    print(report)


if __name__ == "__main__":
    self_heal()
