from responses import responses


def get_response(message):

    answer = responses.get(
        message,
        "Sorry, I don't understand that."
    )

    return answer