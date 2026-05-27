// backend/src/main/java/com/placement/repository/DocumentRepository.java
package com.placement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.placement.model.Document;

@Repository
public interface DocumentRepository extends JpaRepository<Document, Long> {
    
    List<Document> findByStatus(Document.DocumentStatus status);
    
    List<Document> findByDocumentType(Document.DocumentType documentType);
    
    List<Document> findByDocumentCategory(Document.DocumentCategory documentCategory);
    
    List<Document> findByIsPublic(Boolean isPublic);
    
    @Query("SELECT d FROM Document d WHERE d.uploadedBy.id = :userId")
    List<Document> findByUploadedBy(@Param("userId") Long userId);
    
    @Query("SELECT d FROM Document d WHERE d.status = :status AND (d.expiryDate IS NULL OR d.expiryDate > CURRENT_TIMESTAMP)")
    List<Document> findActiveDocuments(@Param("status") Document.DocumentStatus status);
}
