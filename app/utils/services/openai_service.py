from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("ROUTER_TOKEN")
)


def generate_with_openrouter(prompt: str):

    response = client.chat.completions.create(

        model="openrouter/free",

        messages=[
            {
                "role": "system",
                "content": (
                    "You are an expert AI Quiz Generator, "
                    "university study planner, resume analyser and "
                    "academic advisor. Always return valid JSON."
                )
            },
            {
                "role": "user",
                "content": prompt
            }
        ],

        temperature=0.3,
        max_tokens=3000
    )

    return response.choices[0].message.content


# import os
# from dotenv import load_dotenv
# from openai import OpenAI

# load_dotenv()

# api_key = os.getenv("ROUTER_TOKEN")

# client = OpenAI(
#     base_url="https://openrouter.ai/api/v1",
#     api_key=api_key
# )


# def generate_with_openrouter(prompt):

#     response = client.chat.completions.create(
#         model="openrouter/free",
#         messages=[
#             {
#                 "role": "user",
#                 "content": prompt
#             }
#         ]
#     )

#     return response.choices[0].message.content
