package com.whisky.worldcup.exception;

public class WhiskyNotFoundException extends RuntimeException {

    public WhiskyNotFoundException(Long id) {
        super("Expression not found: id=" + id);
    }

    public WhiskyNotFoundException(String message) {
        super(message);
    }
}
