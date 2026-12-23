package com.finance.tracker.dto;

public record AuthResponse(String token, UserResponse user) {
  public record UserResponse(String id, String name, String email) {
  }
}
