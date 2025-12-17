import google.generativeai as genai
import json
import sys

# Configure Gemini AI with hardcoded API key
genai.configure(api_key="AIzaSyBQPaFb17aWepkuuzDYDP58-n9Knphtj2w")

def predict_task(description: str):
    if not description:
        return "low", "todo"
    
    try:
        print("🤖 Using GEMINI AI for prediction...")
        sys.stdout.flush()
        
        # List available models first
        try:
            print("🔍 Checking available models...")
            available_models = []
            for m in genai.list_models():
                if 'generateContent' in m.supported_generation_methods:
                    available_models.append(m.name)
                    print(f"   ✓ Available: {m.name}")
            sys.stdout.flush()
        except Exception as list_error:
            print(f"   ⚠️  Could not list models: {list_error}")
            sys.stdout.flush()
        
        # Try multiple model names in order of preference
        model_names = [
            'models/gemini-2.5-flash',
            'models/gemini-2.5-pro',
            'models/gemini-2.0-flash',
            'models/gemini-flash-latest',
            'models/gemini-pro-latest',
            'gemini-2.5-flash',
            'gemini-2.5-pro',
            'gemini-1.5-flash',
            'gemini-1.5-pro', 
            'gemini-pro'
        ]
        
        model = None
        used_model_name = None
        
        for model_name in model_names:
            try:
                print(f"🔄 Trying model: {model_name}")
                sys.stdout.flush()
                model = genai.GenerativeModel(model_name)
                used_model_name = model_name
                print(f"✅ Successfully loaded model: {model_name}")
                sys.stdout.flush()
                break
            except Exception as model_error:
                print(f"   ❌ Failed: {model_error}")
                sys.stdout.flush()
                continue
        
        if model is None:
            raise Exception("No available Gemini models found")
        
        # Create prompt for Gemini
        prompt = f"""
        Analyze the following task description and determine its priority and status.
        
        Task Description: "{description}"
        
        Rules:
        - Priority should be one of: "high", "medium", "low"
          * "high": urgent, critical, blocker, bugs, fixes, errors, failures, ASAP tasks
          * "medium": features, updates, enhancements, improvements, implementations
          * "low": minor tasks, documentation, general tasks
        
        - Status should be one of: "done", "progress", "todo"
          * "done": completed, finished, fixed, resolved
          * "progress": in progress, working on, ongoing, started
          * "todo": not started, pending, new tasks
        
        Respond ONLY with a JSON object in this exact format (no markdown, no extra text):
        {{"priority": "high|medium|low", "status": "done|progress|todo"}}
        """
        
        print(f"⏳ Sending request to Gemini API using {used_model_name}...")
        sys.stdout.flush()
        
        # Generate response
        response = model.generate_content(prompt)
        result_text = response.text.strip()
        
        print(f"📥 Received response from Gemini")
        print(f"   Raw response: {result_text}")
        sys.stdout.flush()
        
        # Clean up response (remove markdown code blocks if present)
        result_text = result_text.replace("```json", "").replace("```", "").strip()
        
        # Parse JSON response
        result = json.loads(result_text)
        
        priority = result.get("priority", "low")
        status = result.get("status", "todo")
        
        # Validate responses
        valid_priorities = ["high", "medium", "low"]
        valid_statuses = ["done", "progress", "todo"]
        
        if priority not in valid_priorities:
            priority = "low"
        if status not in valid_statuses:
            status = "todo"
        
        print(f"✨ GEMINI AI RESULT:")
        print(f"   Priority: {priority}")
        print(f"   Status: {status}")
        sys.stdout.flush()
        
        return priority, status
        
    except Exception as e:
        print(f"\n⚠️  GEMINI AI ERROR: {str(e)}")
        print(f"🔄 Switching to FALLBACK (Rule-based) system...")
        sys.stdout.flush()
        
        # Fallback to rule-based system if Gemini fails
        priority, status = fallback_predict(description)
        
        print(f"✨ FALLBACK RESULT:")
        print(f"   Priority: {priority}")
        print(f"   Status: {status}")
        sys.stdout.flush()
        
        return priority, status


def fallback_predict(description: str):
    """Fallback rule-based prediction if Gemini fails"""
    print("🔧 Analyzing with rule-based system...")
    sys.stdout.flush()
    
    desc = description.lower()
    
    # priority heuristics
    if any(k in desc for k in ["urgent", "asap", "immediately", "critical", "blocker"]):
        priority = "high"
        print(f"   ➜ Found urgent keywords -> Priority: high")
    elif any(k in desc for k in ["update", "feature", "enhance", "improve", "implement", "task"]):
        priority = "medium"
        print(f"   ➜ Found feature keywords -> Priority: medium")
    elif any(k in desc for k in ["bug", "fix", "error", "fail"]):
        priority = "high"
        print(f"   ➜ Found bug keywords -> Priority: high")
    else:
        priority = "low"
        print(f"   ➜ No special keywords -> Priority: low")

    # status heuristics
    if any(k in desc for k in ["done", "completed", "fixed"]):
        status = "done"
        print(f"   ➜ Found completion keywords -> Status: done")
    elif any(k in desc for k in ["in progress", "progress", "working", "ongoing"]):
        status = "progress"
        print(f"   ➜ Found progress keywords -> Status: progress")
    else:
        status = "todo"
        print(f"   ➜ No status keywords -> Status: todo")
    
    sys.stdout.flush()
    return priority, status