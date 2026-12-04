from openai import OpenAI

#create openAI client
client = OpenAI()

print("connecting to AI...")

#send a question to the AI model
response = client.responses.create(model="gpt-5.5", input="Hello! Introduce yourself in simple English.")

#Display AI response
print("\nIntelliBot AI:")
print(response.output_text)