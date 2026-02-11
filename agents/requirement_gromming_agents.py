import json

def requirement_grooming(brd_text):
    """
    This function simulates an AI Requirement Grooming Agent.
    It converts BRD text into Epics and User Stories.
    """

    # In real implementation, this prompt goes to an LLM
    prompt = f"""
    You are a Business Analyst.
    Read the following BRD and convert it into Epics and User Stories.

    BRD:
    {brd_text}

    Output in JSON format with Epic and Stories.
    """

    # ---- AI CALL (Simulated / Replaceable) ----
    # For now, we simulate AI output
    response = {
        "Epics": [
            {
                "Epic": "User Authentication",
                "Stories": [
                    "User registers with email and password",
                    "User logs in with valid credentials",
                    "User sees error on invalid login",
                    "User logs out successfully"
                ]
            },
            {
                "Epic": "Product Management",
                "Stories": [
                    "User searches for products",
                    "User views product details"
                ]
            },
            {
                "Epic": "Order Management",
                "Stories": [
                    "User adds products to cart",
                    "User places an order successfully"
                ]
            }
        ]
    }

    return response


def save_output(data):
    with open("output/stories.json", "w") as file:
        json.dump(data, file, indent=4)


def run_requirement_grooming_agent():
    with open("brd/brd.txt", "r") as file:
        brd_text = file.read()

    result = requirement_grooming(brd_text)
    save_output(result)

    print("✅ Requirement Grooming Agent completed. Stories generated.")


if __name__ == "__main__":
    run_requirement_grooming_agent()
