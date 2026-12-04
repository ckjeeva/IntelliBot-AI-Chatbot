from chatbot import get_response


print("================================")
print("       WELCOME TO INTELLIBOT")
print("================================")

name = input("Enter your name: ")

print("\nHello", name)
print("I am your personal assistant.")

print("\nType 'bye' to exit the chatbot.")


while True:

    try:

        message = input("\nYou: ")

        message = message.strip().lower()

        answer = get_response(message)

        print("IntelliBot:", answer)

        # Save conversation history

        with open("chat_history.txt", "a") as file:

            file.write("You: " + message + "\n")

            file.write("IntelliBot: " + answer + "\n")

        if message == "bye":

            break

    except (KeyboardInterrupt, EOFError):

        print("\nChat interrupted.")
        break

    except OSError as error:

        print("File error:", error)


print("\nThank you for using IntelliBot!")