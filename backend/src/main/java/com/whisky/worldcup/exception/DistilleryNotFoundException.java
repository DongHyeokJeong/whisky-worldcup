package com.whisky.worldcup.exception;

public class DistilleryNotFoundException extends RuntimeException {

    public DistilleryNotFoundException(String brandName) {
        super("Distillery not found for brand: " + brandName);
    }
}
