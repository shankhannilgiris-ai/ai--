from selenium import webdriver
from selenium.webdriver.common.by import By
import time

driver = webdriver.Chrome()
driver.get("https://example.com/login")
driver.maximize_window()

# Step 1: Enter username
driver.find_element(By.ID, "username").send_keys("admin")

# Step 2: Enter password
driver.find_element(By.ID, "password").send_keys("admin123")

# Step 3: Click login
driver.find_element(By.ID, "loginBtn").click()

time.sleep(2)

# Step 4: Verify dashboard
if "dashboard" in driver.current_url.lower():
    print("TEST PASSED: Login successful")
else:
    print("TEST FAILED: Login unsuccessful")

driver.quit()
