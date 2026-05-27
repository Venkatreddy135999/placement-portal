// backend/src/main/java/com/placement/exception/BadRequestException.java
package com.placement.exception;

public class BadRequestException extends RuntimeException {
    public BadRequestException(String message) {
        super(message);
    }
}
