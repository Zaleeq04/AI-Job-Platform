import ollama

def ask_ai(message: str):
    response = ollama.chat(
        model="llama3.2",
        messages=[
            {
                "role": "user",
                "content": message
            }
        ],
        options={
            "temperature": 0.3,
            "num_predict": 250
        }
    )

    return response["message"]["content"]