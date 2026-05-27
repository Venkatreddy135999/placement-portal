// backend/src/main/java/com/placement/service/impl/AIService.java
package com.placement.service.impl;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import com.placement.dto.response.ResumeAnalysisResponse;

@Service
public class AIService {
    
    private static final Logger logger = LoggerFactory.getLogger(AIService.class);
    
    private static final Set<String> SKILLS_DATABASE = Set.of(
        "Java", "Python", "Spring Boot", "React", "Angular", "Node.js",
        "AWS", "Docker", "Kubernetes", "Microservices", "REST API",
        "SQL", "MongoDB", "Git", "Jenkins", "DevOps"
    );
    
    public ResumeAnalysisResponse analyzeResume(String resumeText, Long jobId) {
        // Extract skills from resume
        Set<String> foundSkills = extractSkills(resumeText);
        
        // Calculate ATS score
        int atsScore = calculateATSScore(foundSkills, resumeText.length());
        
        // Calculate keyword match
        double keywordMatch = calculateKeywordMatch(resumeText);
        
        // Analyze skill gap
        ResumeAnalysisResponse.SkillGapAnalysis skillGap = analyzeSkillGap(foundSkills);
        
        // Calculate overall score
        double resumeScore = (atsScore * 0.5) + (keywordMatch * 0.3) + (skillGap.getMatchPercentage() * 0.2);
        
        // Generate recommendations
        List<String> recommendations = generateRecommendations(skillGap, atsScore);
        
        return ResumeAnalysisResponse.builder()
            .atsScore(atsScore)
            .keywordMatchPercentage(keywordMatch)
            .resumeScore(resumeScore)
            .skillGap(skillGap)
            .recommendations(recommendations)
            .build();
    }
    
    private Set<String> extractSkills(String text) {
        Set<String> found = new HashSet<>();
        String lowerText = text.toLowerCase();
        for (String skill : SKILLS_DATABASE) {
            if (lowerText.contains(skill.toLowerCase())) {
                found.add(skill);
            }
        }
        return found;
    }
    
    private int calculateATSScore(Set<String> skills, int textLength) {
        int score = 0;
        // Skills score (60 points)
        score += Math.min(skills.size() * 10, 60);
        // Length score (20 points)
        if (textLength > 1000) score += 20;
        else if (textLength > 500) score += 10;
        return Math.min(score, 100);
    }
    
    private double calculateKeywordMatch(String text) {
        String[] keywords = {"project", "experience", "education", "skills", "achievement"};
        String lowerText = text.toLowerCase();
        long matches = Arrays.stream(keywords).filter(lowerText::contains).count();
        return (matches / (double) keywords.length) * 100;
    }
    
    private ResumeAnalysisResponse.SkillGapAnalysis analyzeSkillGap(Set<String> foundSkills) {
        Set<String> inDemand = Set.of("Java", "Spring Boot", "React", "AWS", "Docker");
        Set<String> missing = new HashSet<>(inDemand);
        missing.removeAll(foundSkills);
        
        Set<String> strengths = new HashSet<>(foundSkills);
        strengths.retainAll(inDemand);
        
        double match = (strengths.size() / (double) inDemand.size()) * 100;
        
        return ResumeAnalysisResponse.SkillGapAnalysis.builder()
            .missingSkills(new ArrayList<>(missing))
            .strengths(new ArrayList<>(strengths))
            .matchPercentage(match)
            .weightedScore(match)
            .build();
    }
    
    private List<String> generateRecommendations(ResumeAnalysisResponse.SkillGapAnalysis gap, int atsScore) {
        List<String> recs = new ArrayList<>();
        if (atsScore < 60) {
            recs.add("Improve ATS score by adding more relevant keywords");
        }
        if (!gap.getMissingSkills().isEmpty()) {
            recs.add("Learn: " + String.join(", ", gap.getMissingSkills()));
        }
        recs.add("Add quantifiable achievements with numbers");
        return recs;
    }
}