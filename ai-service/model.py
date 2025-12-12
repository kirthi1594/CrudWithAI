def predict_task(description: str):
    if not description:
        return "low", "todo"
    desc = description.lower()
    # priority heuristics
    if any(k in desc for k in ["urgent", "asap", "immediately", "critical", "blocker"]):
        priority = "high"
    elif any(k in desc for k in ["update", "feature", "enhance", "improve", "implement", "task"]):
        priority = "medium"
    elif any(k in desc for k in ["bug", "fix", "error", "fail"]):
        priority = "high"
    else:
        priority = "low"

    # status heuristics
    if any(k in desc for k in ["done", "completed", "fixed"]):
        status = "done"
    elif any(k in desc for k in ["in progress", "progress", "working", "ongoing"]):
        status = "progress"
    else:
        status = "todo"

    return priority, status