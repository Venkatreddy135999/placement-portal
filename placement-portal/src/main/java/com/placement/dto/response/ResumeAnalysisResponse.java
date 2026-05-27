// backend/src/main/java/com/placement/dto/response/ResumeAnalysisResponse.java
package com.placement.dto.response;

import java.util.List;

public class ResumeAnalysisResponse {
    private Integer atsScore;
    private Double keywordMatchPercentage;
    private Double resumeScore;
    private SkillGapAnalysis skillGap;
    private List<String> recommendations;
    
    public static class SkillGapAnalysis {
        private List<String> missingSkills;
        private List<String> strengths;
        private Double matchPercentage;
        private Double weightedScore;
        
        // Manual getters/setters and builder since Lombok is not working
        public SkillGapAnalysis() {}
        
        public SkillGapAnalysis(List<String> missingSkills, List<String> strengths, Double matchPercentage, Double weightedScore) {
            this.missingSkills = missingSkills;
            this.strengths = strengths;
            this.matchPercentage = matchPercentage;
            this.weightedScore = weightedScore;
        }
        
        public static SkillGapAnalysisBuilder builder() {
            return new SkillGapAnalysisBuilder();
        }
        
        public List<String> getMissingSkills() { return missingSkills; }
        public void setMissingSkills(List<String> missingSkills) { this.missingSkills = missingSkills; }
        public List<String> getStrengths() { return strengths; }
        public void setStrengths(List<String> strengths) { this.strengths = strengths; }
        public Double getMatchPercentage() { return matchPercentage; }
        public void setMatchPercentage(Double matchPercentage) { this.matchPercentage = matchPercentage; }
        public Double getWeightedScore() { return weightedScore; }
        public void setWeightedScore(Double weightedScore) { this.weightedScore = weightedScore; }
        
        public static class SkillGapAnalysisBuilder {
            private List<String> missingSkills;
            private List<String> strengths;
            private Double matchPercentage;
            private Double weightedScore;
            
            public SkillGapAnalysisBuilder missingSkills(List<String> missingSkills) { this.missingSkills = missingSkills; return this; }
            public SkillGapAnalysisBuilder strengths(List<String> strengths) { this.strengths = strengths; return this; }
            public SkillGapAnalysisBuilder matchPercentage(Double matchPercentage) { this.matchPercentage = matchPercentage; return this; }
            public SkillGapAnalysisBuilder weightedScore(Double weightedScore) { this.weightedScore = weightedScore; return this; }
            
            public SkillGapAnalysis build() {
                return new SkillGapAnalysis(missingSkills, strengths, matchPercentage, weightedScore);
            }
        }
    }
    
    // Manual getters/setters and builder since Lombok is not working
    public ResumeAnalysisResponse() {}
    
    public ResumeAnalysisResponse(Integer atsScore, Double keywordMatchPercentage, Double resumeScore, SkillGapAnalysis skillGap, List<String> recommendations) {
        this.atsScore = atsScore;
        this.keywordMatchPercentage = keywordMatchPercentage;
        this.resumeScore = resumeScore;
        this.skillGap = skillGap;
        this.recommendations = recommendations;
    }
    
    public static ResumeAnalysisResponseBuilder builder() {
        return new ResumeAnalysisResponseBuilder();
    }
    
    public Integer getAtsScore() { return atsScore; }
    public void setAtsScore(Integer atsScore) { this.atsScore = atsScore; }
    public Double getKeywordMatchPercentage() { return keywordMatchPercentage; }
    public void setKeywordMatchPercentage(Double keywordMatchPercentage) { this.keywordMatchPercentage = keywordMatchPercentage; }
    public Double getResumeScore() { return resumeScore; }
    public void setResumeScore(Double resumeScore) { this.resumeScore = resumeScore; }
    public SkillGapAnalysis getSkillGap() { return skillGap; }
    public void setSkillGap(SkillGapAnalysis skillGap) { this.skillGap = skillGap; }
    public List<String> getRecommendations() { return recommendations; }
    public void setRecommendations(List<String> recommendations) { this.recommendations = recommendations; }
    
    public static class ResumeAnalysisResponseBuilder {
        private Integer atsScore;
        private Double keywordMatchPercentage;
        private Double resumeScore;
        private SkillGapAnalysis skillGap;
        private List<String> recommendations;
        
        public ResumeAnalysisResponseBuilder atsScore(Integer atsScore) { this.atsScore = atsScore; return this; }
        public ResumeAnalysisResponseBuilder keywordMatchPercentage(Double keywordMatchPercentage) { this.keywordMatchPercentage = keywordMatchPercentage; return this; }
        public ResumeAnalysisResponseBuilder resumeScore(Double resumeScore) { this.resumeScore = resumeScore; return this; }
        public ResumeAnalysisResponseBuilder skillGap(SkillGapAnalysis skillGap) { this.skillGap = skillGap; return this; }
        public ResumeAnalysisResponseBuilder recommendations(List<String> recommendations) { this.recommendations = recommendations; return this; }
        
        public ResumeAnalysisResponse build() {
            return new ResumeAnalysisResponse(atsScore, keywordMatchPercentage, resumeScore, skillGap, recommendations);
        }
    }
}