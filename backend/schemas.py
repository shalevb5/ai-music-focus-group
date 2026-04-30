from pydantic import BaseModel, Field
from typing import List

class AgentFeedback(BaseModel):
    """
    This defines the exact JSON structure we will force the OpenAI API to return.
    """
    agent_persona: str = Field(description="The name of the persona providing the feedback")
    overall_score: int = Field(ge=1, le=10, description="Score from 1 to 10")
    pros: List[str] = Field(description="A list of 2-3 things that worked well in the track")
    cons: List[str] = Field(description="A list of 2-3 areas for improvement")
    detailed_analysis: str = Field(description="A short paragraph explaining the score and feedback")

class FocusGroupResult(BaseModel):
    """
    This will hold the combined feedback from ALL agents.
    """
    track_name: str
    average_score: float
    individual_feedbacks: List[AgentFeedback]