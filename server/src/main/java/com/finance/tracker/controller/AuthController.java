package com.finance.tracker.controller;

import com.finance.tracker.dto.*;
import com.finance.tracker.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
  private final AuthService service;

  public AuthController(AuthService s) {
    service = s;
  }

  @PostMapping("/register")
  public AuthResponse register(@Valid @RequestBody RegisterRequest r) {
    return service.register(r);
  }

  @PostMapping("/login")
  public AuthResponse login(@Valid @RequestBody AuthRequest r) {
    return service.login(r);
  }

  @GetMapping("/me")
  public AuthResponse.UserResponse me(Authentication a) {
    return service.me(a.getName());
  }
}
