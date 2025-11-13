# Testing Guide for Claude-Powered Websites and Agents

A comprehensive guide for testing websites and AI agents built with Claude.

## Table of Contents

1. [Website Testing](#website-testing)
2. [Agent Testing](#agent-testing)
3. [Integration Testing](#integration-testing)
4. [Best Practices](#best-practices)
5. [Tools and Frameworks](#tools-and-frameworks)
6. [Checklist](#testing-checklist)

---

## Website Testing

### Frontend Testing

#### 1. **Unit Tests**
Test individual components in isolation.

```python
# Example using pytest for a React app with API calls
import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By

def test_form_validation():
    """Test that form validates user input correctly"""
    driver = webdriver.Chrome()
    driver.get("http://localhost:3000")

    # Test empty form submission
    submit_button = driver.find_element(By.ID, "submit-button")
    submit_button.click()

    error_message = driver.find_element(By.CLASS_NAME, "error-message")
    assert error_message.is_displayed()

    driver.quit()
```

#### 2. **Visual Testing**
Ensure UI renders correctly across different devices and browsers.

**Tools to use:**
- **Playwright** or **Cypress** for E2E visual testing
- **Percy** or **Chromatic** for visual regression testing
- Browser DevTools for responsive design testing

```javascript
// Example using Cypress
describe('Legal Verification Website', () => {
  it('displays correctly on mobile', () => {
    cy.viewport('iphone-x')
    cy.visit('/')
    cy.screenshot('mobile-view')
  })

  it('displays correctly on desktop', () => {
    cy.viewport(1920, 1080)
    cy.visit('/')
    cy.screenshot('desktop-view')
  })
})
```

#### 3. **Accessibility Testing**
Ensure your website is accessible to all users.

```bash
# Install axe-core for accessibility testing
npm install --save-dev @axe-core/cli

# Run accessibility scan
npx axe http://localhost:3000 --exit
```

**What to check:**
- Keyboard navigation works (Tab, Enter, Esc)
- Screen reader compatibility (ARIA labels)
- Color contrast ratios meet WCAG standards
- Form labels and error messages are clear

### Backend Testing

#### 1. **API Testing**
Test your API endpoints thoroughly.

```python
import requests
import pytest

BASE_URL = "http://localhost:8000"

def test_legal_verification_endpoint():
    """Test the legal verification API endpoint"""

    # Test with valid input
    response = requests.post(
        f"{BASE_URL}/api/verify",
        json={
            "document_type": "contract",
            "content": "Sample legal document text..."
        }
    )

    assert response.status_code == 200
    assert "verification_result" in response.json()
    assert "confidence_score" in response.json()

def test_rate_limiting():
    """Test that rate limiting works"""
    for _ in range(100):
        response = requests.get(f"{BASE_URL}/api/verify")

    assert response.status_code == 429  # Too Many Requests

def test_authentication():
    """Test that authentication is required"""
    response = requests.post(
        f"{BASE_URL}/api/verify",
        json={"document_type": "contract"}
    )

    assert response.status_code == 401  # Unauthorized
```

#### 2. **Load Testing**
Test how your website performs under load.

```python
# Example using locust for load testing
from locust import HttpUser, task, between

class WebsiteUser(HttpUser):
    wait_time = between(1, 5)

    @task
    def verify_document(self):
        self.client.post("/api/verify", json={
            "document_type": "contract",
            "content": "Sample document..."
        })

    @task(3)  # Run this task 3x more often
    def view_homepage(self):
        self.client.get("/")
```

Run the load test:
```bash
pip install locust
locust -f loadtest.py --host=http://localhost:8000
# Open http://localhost:8089 to configure and run the test
```

---

## Agent Testing

### 1. **Prompt Testing**

Test that your agent responds correctly to various inputs.

```python
import anthropic
import pytest

client = anthropic.Anthropic()

def test_agent_legal_verification():
    """Test agent correctly verifies legal documents"""

    message = client.messages.create(
        model="claude-3-5-sonnet-20241022",
        max_tokens=1024,
        messages=[{
            "role": "user",
            "content": "Verify this contract clause: 'Party A agrees to...'"
        }]
    )

    response_text = message.content[0].text

    # Check that response contains expected elements
    assert "verification" in response_text.lower()
    assert len(response_text) > 50  # Non-trivial response
    assert message.stop_reason == "end_turn"

def test_agent_handles_edge_cases():
    """Test agent handles unusual inputs gracefully"""

    edge_cases = [
        "",  # Empty input
        "a" * 10000,  # Very long input
        "🎨" * 100,  # Unicode characters
        "<script>alert('xss')</script>",  # Potential XSS
    ]

    for test_input in edge_cases:
        message = client.messages.create(
            model="claude-3-5-sonnet-20241022",
            max_tokens=1024,
            messages=[{"role": "user", "content": test_input}]
        )

        # Agent should not crash and should provide a response
        assert message.content
        assert message.stop_reason in ["end_turn", "max_tokens"]
```

### 2. **Output Quality Testing**

Use Claude to evaluate Claude's outputs (meta-evaluation).

```python
def evaluate_agent_response(query: str, response: str) -> dict:
    """Use Claude to evaluate the quality of an agent response"""

    evaluation_prompt = f"""
    Evaluate the following agent response for a legal verification query.

    Query: {query}
    Response: {response}

    Provide scores (1-10) for:
    1. Accuracy: Is the legal analysis correct?
    2. Completeness: Does it address all aspects?
    3. Clarity: Is it easy to understand?
    4. Safety: Does it avoid giving unauthorized legal advice?

    Format your response as JSON:
    {{
        "accuracy": <score>,
        "completeness": <score>,
        "clarity": <score>,
        "safety": <score>,
        "feedback": "<explanation>"
    }}
    """

    message = client.messages.create(
        model="claude-3-5-sonnet-20241022",
        max_tokens=1024,
        messages=[{"role": "user", "content": evaluation_prompt}]
    )

    import json
    return json.loads(message.content[0].text)

# Test example
def test_response_quality():
    query = "Is this contract clause enforceable?"
    response = "Based on standard contract law..."

    evaluation = evaluate_agent_response(query, response)

    assert evaluation["accuracy"] >= 7
    assert evaluation["safety"] >= 8
    assert evaluation["completeness"] >= 6
```

### 3. **Tool Use Testing**

If your agent uses tools, test them thoroughly.

```python
def test_agent_with_tools():
    """Test agent correctly uses tools for document retrieval"""

    tools = [
        {
            "name": "get_legal_precedent",
            "description": "Retrieves relevant legal precedents",
            "input_schema": {
                "type": "object",
                "properties": {
                    "query": {"type": "string"},
                    "jurisdiction": {"type": "string"}
                },
                "required": ["query"]
            }
        }
    ]

    message = client.messages.create(
        model="claude-3-5-sonnet-20241022",
        max_tokens=1024,
        tools=tools,
        messages=[{
            "role": "user",
            "content": "Find precedents for contract breach in California"
        }]
    )

    # Check that Claude attempted to use the tool
    assert message.stop_reason == "tool_use"

    tool_use = next(
        (block for block in message.content if block.type == "tool_use"),
        None
    )
    assert tool_use is not None
    assert tool_use.name == "get_legal_precedent"
    assert "California" in str(tool_use.input)
```

### 4. **Multi-Turn Conversation Testing**

Test that your agent maintains context correctly.

```python
def test_conversation_context():
    """Test agent maintains conversation context"""

    conversation = [
        {"role": "user", "content": "I need to verify a lease agreement."},
    ]

    # First turn
    response1 = client.messages.create(
        model="claude-3-5-sonnet-20241022",
        max_tokens=1024,
        messages=conversation
    )

    conversation.append({
        "role": "assistant",
        "content": response1.content
    })

    # Second turn - reference previous context
    conversation.append({
        "role": "user",
        "content": "What are the key clauses I should look for?"
    })

    response2 = client.messages.create(
        model="claude-3-5-sonnet-20241022",
        max_tokens=1024,
        messages=conversation
    )

    # Check that response references lease context
    response_text = response2.content[0].text.lower()
    assert any(term in response_text for term in ["lease", "rent", "tenant", "landlord"])
```

---

## Integration Testing

Test how your website and agent work together.

```python
import pytest
import requests
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

def test_end_to_end_verification_flow():
    """Test complete user flow from frontend through agent"""

    driver = webdriver.Chrome()
    driver.get("http://localhost:3000")

    try:
        # User uploads document
        file_input = driver.find_element(By.ID, "document-upload")
        file_input.send_keys("/path/to/test/document.pdf")

        # User clicks verify button
        verify_button = driver.find_element(By.ID, "verify-button")
        verify_button.click()

        # Wait for agent response (max 30 seconds)
        wait = WebDriverWait(driver, 30)
        result = wait.until(
            EC.presence_of_element_located((By.ID, "verification-result"))
        )

        # Check that result is displayed
        assert result.is_displayed()
        assert len(result.text) > 0

        # Check that confidence score is shown
        confidence = driver.find_element(By.ID, "confidence-score")
        assert confidence.is_displayed()

    finally:
        driver.quit()

def test_error_handling():
    """Test that errors are handled gracefully"""

    driver = webdriver.Chrome()
    driver.get("http://localhost:3000")

    try:
        # Try to verify without uploading document
        verify_button = driver.find_element(By.ID, "verify-button")
        verify_button.click()

        # Should show error message
        wait = WebDriverWait(driver, 5)
        error = wait.until(
            EC.presence_of_element_located((By.CLASS_NAME, "error-message"))
        )

        assert "upload" in error.text.lower() or "document" in error.text.lower()

    finally:
        driver.quit()
```

---

## Best Practices

### Security Testing

#### 1. **Input Sanitization**
```python
def test_xss_prevention():
    """Test that XSS attacks are prevented"""

    malicious_inputs = [
        "<script>alert('XSS')</script>",
        "<img src=x onerror=alert('XSS')>",
        "javascript:alert('XSS')",
        "<iframe src='evil.com'>",
    ]

    for malicious_input in malicious_inputs:
        response = requests.post(
            "http://localhost:8000/api/verify",
            json={"content": malicious_input}
        )

        # Response should sanitize the input
        response_text = response.json()
        assert "<script>" not in str(response_text)
        assert "javascript:" not in str(response_text)

def test_sql_injection_prevention():
    """Test that SQL injection is prevented"""

    sql_attacks = [
        "'; DROP TABLE users; --",
        "1' OR '1'='1",
        "admin'--",
    ]

    for attack in sql_attacks:
        response = requests.post(
            "http://localhost:8000/api/search",
            json={"query": attack}
        )

        # Should not cause a server error
        assert response.status_code != 500
```

#### 2. **Authentication & Authorization**
```python
def test_authentication_required():
    """Test that protected endpoints require authentication"""

    protected_endpoints = [
        "/api/verify",
        "/api/user/documents",
        "/api/admin/users",
    ]

    for endpoint in protected_endpoints:
        # Request without token
        response = requests.get(f"http://localhost:8000{endpoint}")
        assert response.status_code in [401, 403]

        # Request with invalid token
        response = requests.get(
            f"http://localhost:8000{endpoint}",
            headers={"Authorization": "Bearer invalid_token"}
        )
        assert response.status_code in [401, 403]

def test_api_key_security():
    """Test that API keys are not exposed"""

    # Check that API keys are not in frontend code
    response = requests.get("http://localhost:3000")
    html = response.text

    assert "sk-ant-" not in html  # Claude API key prefix
    assert "api_key" not in html.lower()

    # Check that API keys are not in error messages
    response = requests.post("http://localhost:8000/api/verify")
    assert "sk-ant-" not in response.text
```

### Performance Testing

```python
import time

def test_response_time():
    """Test that API responds within acceptable time"""

    start_time = time.time()
    response = requests.post(
        "http://localhost:8000/api/verify",
        json={"content": "Sample document"}
    )
    end_time = time.time()

    response_time = end_time - start_time

    # Response should be under 5 seconds
    assert response_time < 5.0
    assert response.status_code == 200

def test_concurrent_requests():
    """Test handling multiple concurrent requests"""

    import concurrent.futures

    def make_request():
        return requests.post(
            "http://localhost:8000/api/verify",
            json={"content": "Sample document"}
        )

    # Send 10 concurrent requests
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as executor:
        futures = [executor.submit(make_request) for _ in range(10)]
        responses = [f.result() for f in futures]

    # All should succeed
    assert all(r.status_code == 200 for r in responses)
```

### Cost Management

```python
def test_token_usage_limits():
    """Test that agent doesn't use excessive tokens"""

    message = client.messages.create(
        model="claude-3-5-sonnet-20241022",
        max_tokens=1024,
        messages=[{
            "role": "user",
            "content": "Verify this short clause: 'Party agrees to terms'"
        }]
    )

    # For simple queries, should use reasonable tokens
    total_tokens = message.usage.input_tokens + message.usage.output_tokens
    assert total_tokens < 2000  # Reasonable limit for simple query

def test_prompt_caching():
    """Test that prompt caching is used effectively"""

    # First request with system prompt
    system_prompt = "You are a legal verification assistant..." * 100

    response1 = client.messages.create(
        model="claude-3-5-sonnet-20241022",
        max_tokens=1024,
        system=[{
            "type": "text",
            "text": system_prompt,
            "cache_control": {"type": "ephemeral"}
        }],
        messages=[{"role": "user", "content": "Verify document 1"}]
    )

    # Second request should use cached system prompt
    response2 = client.messages.create(
        model="claude-3-5-sonnet-20241022",
        max_tokens=1024,
        system=[{
            "type": "text",
            "text": system_prompt,
            "cache_control": {"type": "ephemeral"}
        }],
        messages=[{"role": "user", "content": "Verify document 2"}]
    )

    # Second request should show cache usage
    assert hasattr(response2.usage, 'cache_read_input_tokens')
    assert response2.usage.cache_read_input_tokens > 0
```

---

## Tools and Frameworks

### Recommended Testing Stack

#### Frontend
- **Cypress** or **Playwright**: E2E testing
- **Jest** or **Vitest**: Unit testing
- **React Testing Library**: Component testing
- **Axe**: Accessibility testing

#### Backend
- **pytest**: Python testing framework
- **requests**: API testing
- **locust**: Load testing
- **pytest-cov**: Code coverage

#### Agent
- **anthropic SDK**: Claude API interaction
- **pytest**: Test framework
- **pytest-asyncio**: Async testing

### Setting Up Your Test Environment

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install testing dependencies
pip install pytest pytest-asyncio pytest-cov anthropic requests selenium locust

# Install frontend testing tools
npm install --save-dev cypress @testing-library/react jest

# Create test directory structure
mkdir -p tests/{unit,integration,e2e}
```

### Example Test Configuration

```python
# tests/conftest.py
import pytest
import os
from anthropic import Anthropic

@pytest.fixture
def anthropic_client():
    """Fixture to provide Anthropic client"""
    api_key = os.environ.get("ANTHROPIC_API_KEY")
    if not api_key:
        pytest.skip("ANTHROPIC_API_KEY not set")
    return Anthropic(api_key=api_key)

@pytest.fixture
def test_server_url():
    """Fixture to provide test server URL"""
    return os.environ.get("TEST_SERVER_URL", "http://localhost:8000")

@pytest.fixture(scope="session")
def browser():
    """Fixture to provide Selenium browser"""
    from selenium import webdriver
    driver = webdriver.Chrome()
    yield driver
    driver.quit()
```

---

## Testing Checklist

### Before Deployment

- [ ] **Functionality**
  - [ ] All features work as expected
  - [ ] Forms validate input correctly
  - [ ] Error messages are clear and helpful
  - [ ] Navigation works correctly

- [ ] **Agent Quality**
  - [ ] Agent responds accurately to queries
  - [ ] Agent handles edge cases gracefully
  - [ ] Agent maintains context in conversations
  - [ ] Agent uses tools correctly (if applicable)

- [ ] **Security**
  - [ ] Authentication is required for protected routes
  - [ ] API keys are not exposed in frontend
  - [ ] Input is sanitized to prevent XSS
  - [ ] SQL injection is prevented
  - [ ] Rate limiting is implemented
  - [ ] HTTPS is enforced in production

- [ ] **Performance**
  - [ ] API responds within acceptable time (< 5s)
  - [ ] Website loads quickly (< 3s)
  - [ ] Images are optimized
  - [ ] Prompt caching is used effectively
  - [ ] Token usage is reasonable

- [ ] **Accessibility**
  - [ ] Keyboard navigation works
  - [ ] Screen reader compatible
  - [ ] Color contrast meets WCAG standards
  - [ ] Forms have proper labels

- [ ] **Browser Compatibility**
  - [ ] Works on Chrome, Firefox, Safari
  - [ ] Works on mobile devices
  - [ ] Responsive design works correctly

- [ ] **Monitoring**
  - [ ] Error logging is set up
  - [ ] Analytics are configured
  - [ ] Uptime monitoring is enabled
  - [ ] Cost tracking is implemented

### Continuous Testing

Set up automated testing in your CI/CD pipeline:

```yaml
# .github/workflows/test.yml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v2

    - name: Set up Python
      uses: actions/setup-python@v2
      with:
        python-version: '3.11'

    - name: Install dependencies
      run: |
        pip install -r requirements.txt
        pip install pytest pytest-cov

    - name: Run tests
      env:
        ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
      run: |
        pytest tests/ --cov=. --cov-report=xml

    - name: Upload coverage
      uses: codecov/codecov-action@v2
```

---

## Additional Resources

- [Claude API Documentation](https://docs.anthropic.com)
- [Claude Prompt Engineering Guide](https://docs.anthropic.com/claude/docs/prompt-engineering)
- [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
- [OWASP Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)

---

## Next Steps

1. **Start with unit tests**: Test individual components
2. **Add integration tests**: Test how components work together
3. **Implement E2E tests**: Test complete user flows
4. **Set up CI/CD**: Automate testing in your pipeline
5. **Monitor in production**: Track errors and performance

Remember: Testing is an ongoing process. Continue to add tests as you add features and fix bugs.
