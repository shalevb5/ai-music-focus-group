import os
from dotenv import load_dotenv
from openai import OpenAI
from schemas import AgentFeedback
from prompts import get_system_prompt

# 1. Load the secret key from the .env file
load_dotenv()

# 2. Initialize the OpenAI client
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# Update the function to take audio_data
def get_agent_feedback(persona_name: str, track_name: str, audio_data: dict) -> AgentFeedback:
    system_prompt = get_system_prompt(persona_name)
    
    # Now we give the AI REAL FACTS about the audio
    user_prompt = f"""
    Analyze this NEW unreleased track: '{track_name}'.
    
    Here is the technical data from the audio scan:
    - Tempo: {audio_data['bpm']} BPM
    - Loudness Level: {audio_data['loudness']}
    - Frequency Balance: {audio_data['brightness']}
    - Vocal Analysis: {audio_data['vocal_presence']}
    
    Please provide your expert feedback based on these actual characteristics.
    """

    response = client.beta.chat.completions.parse(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ],
        response_format=AgentFeedback,
        temperature=0.5
    )

    return response.choices[0].message.parsed