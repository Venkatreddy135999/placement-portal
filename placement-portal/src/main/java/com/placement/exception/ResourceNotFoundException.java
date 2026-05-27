// backend/src/main/java/com/placement/exception/ResourceNotFoundException.java
package com.placement.exception;

public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
