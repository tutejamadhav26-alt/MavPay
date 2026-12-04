package com.payment.app.dto;

import java.time.LocalDateTime;

public class ApiErrorResponse {

    private String error;
    private LocalDateTime timestamp;
    private String path;

    public ApiErrorResponse() {
    }

    public ApiErrorResponse(String error, LocalDateTime timestamp, String path) {
        this.error = error;
        this.timestamp = timestamp;
        this.path = path;
    }

    public String getError() {
        return error;
    }

    public void setError(String error) {
        this.error = error;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    public String getPath() {
        return path;
    }

    public void setPath(String path) {
        this.path = path;
    }
}
