package com.whisky.worldcup.controller;

import com.whisky.worldcup.dto.AuthDtos;
import com.whisky.worldcup.service.AuthService;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // B-5. Not in the original 7.2 table, but required for /api/auth/login to
    // be usable by anyone beyond the seeded demo account (data.sql).
    @PostMapping("/register")
    public ResponseEntity<Map<String, Long>> register(@Valid @RequestBody AuthDtos.RegisterRequest request) {
        Long id = authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("id", id));
    }

    @PostMapping("/login")
    public AuthDtos.LoginResponse login(@Valid @RequestBody AuthDtos.LoginRequest request) {
        return authService.login(request);
    }
}
