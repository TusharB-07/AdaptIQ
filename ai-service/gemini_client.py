import google.generativeai as genai

class GeminiClient:
    def __init__(self, api_key: str):
        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel('gemini-pro')

    async def generate_response(self, prompt: str, context: str = ""):
        full_prompt = f"{context}\n\nUser: {prompt}\nAI:" if context else prompt
        response = self.model.generate_content(full_prompt)
        return response.text
