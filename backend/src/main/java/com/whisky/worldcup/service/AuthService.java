package com.whisky.worldcup.service;

import com.whisky.worldcup.domain.User;
import com.whisky.worldcup.dto.AuthDtos;
import com.whisky.worldcup.exception.DuplicateEmailException;
import com.whisky.worldcup.exception.InvalidCredentialsException;
import com.whisky.worldcup.repository.UserRepository;
import com.whisky.worldcup.security.JwtTokenProvider;
import java.time.LocalDateTime;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder,
                        JwtTokenProvider jwtTokenProvider) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    public Long register(AuthDtos.RegisterRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new DuplicateEmailException(request.email());
        }
        User user = new User(request.email(), passwordEncoder.encode(request.password()), LocalDateTime.now());
        return userRepository.save(user).getId();
    }

    public AuthDtos.LoginResponse login(AuthDtos.LoginRequest request) {
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(InvalidCredentialsException::new);
        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new InvalidCredentialsException();
        }
        String token = jwtTokenProvider.generateToken(user.getId(), user.getEmail());
        return new AuthDtos.LoginResponse(token, user.getEmail());
    }
}
