// backend/src/main/java/com/placement/service/impl/DocumentService.java
package com.placement.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placement.model.Document;
import com.placement.model.User;
import com.placement.repository.DocumentRepository;
import com.placement.repository.UserRepository;

@Service
public class DocumentService {
    
    @Autowired
    private DocumentRepository documentRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public List<Document> getAllDocuments() {
        return documentRepository.findAll();
    }
    
    public List<Document> getActiveDocuments() {
        return documentRepository.findActiveDocuments(Document.DocumentStatus.ACTIVE);
    }
    
    public List<Document> getPublicDocuments() {
        return documentRepository.findByIsPublic(true);
    }
    
    public Document getDocumentById(Long id) {
        return documentRepository.findById(id).orElse(null);
    }
    
    public Document createDocument(Document document, Long userId) {
        User user = userRepository.findById(userId).orElse(null);
        document.setUploadedBy(user);
        document.setStatus(Document.DocumentStatus.ACTIVE);
        document.setDownloadCount(0);
        return documentRepository.save(document);
    }
    
    public Document updateDocument(Long id, Document documentDetails) {
        Document document = documentRepository.findById(id).orElse(null);
        if (document != null) {
            document.setTitle(documentDetails.getTitle());
            document.setDescription(documentDetails.getDescription());
            document.setFileName(documentDetails.getFileName());
            document.setFileUrl(documentDetails.getFileUrl());
            document.setFileSize(documentDetails.getFileSize());
            document.setFileType(documentDetails.getFileType());
            document.setDocumentType(documentDetails.getDocumentType());
            document.setDocumentCategory(documentDetails.getDocumentCategory());
            document.setIsPublic(documentDetails.getIsPublic());
            document.setExpiryDate(documentDetails.getExpiryDate());
            document.setTags(documentDetails.getTags());
            document.setStatus(documentDetails.getStatus());
            return documentRepository.save(document);
        }
        return null;
    }
    
    public void deleteDocument(Long id) {
        documentRepository.deleteById(id);
    }
    
    public Document incrementDownloadCount(Long id) {
        Document document = documentRepository.findById(id).orElse(null);
        if (document != null) {
            document.setDownloadCount(document.getDownloadCount() + 1);
            return documentRepository.save(document);
        }
        return null;
    }
}
