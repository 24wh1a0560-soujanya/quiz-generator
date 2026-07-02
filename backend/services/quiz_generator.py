"""
Quiz Generator Service
Uses OpenAI API to generate multiple-choice questions from slide content.
"""
import os
import json
import re
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(
    api_key=os.environ["OPENAI_API_KEY"],
    base_url="https://openrouter.ai/api/v1",
)


def generate_quiz(content: str, difficulty: str, question_count: int) -> list:
    """
    Generate multiple-choice questions from PowerPoint content using OpenAI.
    
    Args:
        content: Extracted text from PowerPoint slides
        difficulty: "simple", "medium", or "complex"
        question_count: Number of questions to generate (5-30)
        
    Returns:
        List of question objects with question, options, correctAnswer, explanation
    """
    difficulty_instructions = {
        "simple": "Ask basic recall and recognition questions. Test understanding of key terms, definitions, and straightforward facts from the content.",
        "medium": "Ask comprehension and application questions. Require understanding of concepts, relationships between ideas, and practical application of the material.",
        "complex": "Ask analysis, evaluation, and synthesis questions. Require critical thinking, connecting multiple concepts, and deeper reasoning about the material."
    }
    
    difficulty_desc = difficulty_instructions.get(difficulty.lower(), difficulty_instructions["medium"])
    
    prompt = f"""You are an expert quiz generator. Generate exactly {question_count} multiple choice questions from the provided PowerPoint content.

Difficulty Level: {difficulty.upper()}
{difficulty_desc}

Content to generate questions from:
{content}

Requirements:
- Each question must be derived ONLY from the provided content
- Exactly 4 options (A, B, C, D) per question
- One correct answer per question
- Plausible distractors that seem reasonable but are incorrect
- Include a clear explanation for why the correct answer is right
- Questions MUST be at {difficulty} difficulty level

Return ONLY valid JSON in this exact format (no markdown, no code fences):
{{
  "questions": [
    {{
      "question": "What is...?",
      "options": ["Option A text", "Option B text", "Option C text", "Option D text"],
      "correctAnswer": 0,
      "explanation": "Explanation text here..."
    }}
  ]
}}

IMPORTANT: 
- correctAnswer must be 0, 1, 2, or 3 (index of the correct option)
- Return valid JSON only, no other text
- Generate exactly {question_count} questions"""

    try:
        response = client.chat.completions.create(
            model="openai/gpt-4o",
            messages=[
                {
                    "role": "system",
                    "content": "You are an expert educational quiz generator. You output only valid JSON."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.7,
            max_tokens=4000,
            extra_headers={
                "HTTP-Referer": "http://localhost:5173",
                "X-Title": "AI Quiz Generator",
            },
        )
        
        raw = response.choices[0].message.content.strip()
        
        # Try to parse JSON directly
        try:
            data = json.loads(raw)
            return data["questions"]
        except json.JSONDecodeError:
            # Try to extract JSON from markdown code fences
            json_match = re.search(r'```(?:json)?\s*([\s\S]*?)```', raw)
            if json_match:
                data = json.loads(json_match.group(1))
                return data["questions"]
            
            # Try to find anything that looks like JSON
            json_match = re.search(r'\{[\s\S]*"questions"[\s\S]*\}', raw)
            if json_match:
                data = json.loads(json_match.group(0))
                return data["questions"]
            
            raise Exception(f"Failed to parse AI response as JSON. Raw response: {raw[:500]}")
    
    except Exception as e:
        raise Exception(f"Quiz generation failed: {str(e)}")