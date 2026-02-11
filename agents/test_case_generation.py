import json

def generate_test_cases(stories_data):
    test_cases = []

    for epic in stories_data["Epics"]:
        for story in epic["Stories"]:
            if "login" in story.lower():
                steps = [
                    "Open application",
                    "Enter valid username",
                    "Enter valid password",
                    "Click login",
                    "Verify dashboard is displayed"
                ]
                expected = "User should be logged in successfully"

            elif "logout" in story.lower():
                steps = [
                    "Click logout button",
                    "Verify user is redirected to login page"
                ]
                expected = "User should be logged out successfully"

            elif "search" in story.lower():
                steps = [
                    "Enter product keyword",
                    "Click search",
                    "Verify product list is displayed"
                ]
                expected = "Matching products should be shown"

            else:
                steps = [
                    "Perform the action described in the story",
                    "Verify expected system behavior"
                ]
                expected = "System should behave as expected"

            test_cases.append({
                "story": story,
                "steps": steps,
                "expected_result": expected
            })

    return test_cases


def run_test_case_generation_agent():
    with open("output/stories.json", "r") as file:
        stories_data = json.load(file)

    test_cases = generate_test_cases(stories_data)

    with open("output/test_cases.json", "w") as file:
        json.dump({"TestCases": test_cases}, file, indent=4)

    print("✅ Test Case Generation Agent completed. Test cases created.")


if __name__ == "__main__":
    run_test_case_generation_agent()
import json