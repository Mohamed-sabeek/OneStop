def generate_career_report(interests=None, skills=None, careerGoals=None):
    """
    Mock AI engine that generates a personalized career report 
    based on the user's onboarding data.
    """
    if not interests:
        interests = []
    if not skills:
        skills = []
        
    skill_lower = [s.lower() for s in skills]
    interest_lower = [i.lower() for i in interests]
    
    # Default fallback
    base_report = {
        "career_matches": [
            {"career": "AI Engineer", "score": 87},
            {"career": "Data Scientist", "score": 82},
            {"career": "Software Developer", "score": 79}
        ],
        "skill_gap": [
            "Machine Learning",
            "Deep Learning",
            "Statistics"
        ],
        "recommended_courses": [
            "Machine Learning by Stanford",
            "Google Data Analytics Certificate"
        ],
        "learning_roadmap": [
            "Learn Python Advanced",
            "Study Machine Learning",
            "Build AI Projects",
            "Apply for internships"
        ]
    }
    
    # Simple logic to adjust scores based on input
    if "data analysis" in interest_lower or "sql" in skill_lower:
        base_report["career_matches"][1]["score"] += 5  # Boost Data Scientist
        
    if "design" in interest_lower or "ui/ux" in skill_lower:
        base_report["career_matches"].append({"career": "UI/UX Designer", "score": 85})
        base_report["recommended_courses"].append("Google UX Design Certificate")
        base_report["skill_gap"].append("Figma Prototyping")

    # Sort matches by score descending
    base_report["career_matches"] = sorted(
        base_report["career_matches"], 
        key=lambda k: k['score'], 
        reverse=True
    )

    return base_report
