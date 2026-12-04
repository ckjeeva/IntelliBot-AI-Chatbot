import requests

url = "http://localhost:11434/api/generate"

data = {
    "model": "llama3.2",
    "prompt": "Hello! Explain Python in simple words.",
    "stream": False
}

response = requests.post(url, json=data)

if response.status_code == 200:

    result = response.json()

    print("\nIntelliBot Response:")
    print(result["response"])

else:
    print("Error:", response.status_code)