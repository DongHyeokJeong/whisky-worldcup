package com.whisky.worldcup.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

import com.whisky.worldcup.domain.User;
import com.whisky.worldcup.dto.AuthDtos;
import com.whisky.worldcup.exception.DuplicateEmailException;
import com.whisky.worldcup.exception.InvalidCredentialsException;
import com.whisky.worldcup.repository.UserRepository;
import com.whisky.worldcup.security.JwtTokenProvider;
import java.lang.reflect.Field;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private JwtTokenProvider jwtTokenProvider;

    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    private AuthService authService;

    @BeforeEach
    void setUp() {
        authService = new AuthService(userRepository, passwordEncoder, jwtTokenProvider);
    }

    @Test
    void register_creates_a_new_user_when_email_is_unused() {
        when(userRepository.existsByEmail("new@whisky.com")).thenReturn(false);
        when(userRepository.save(any())).thenAnswer(inv -> {
            User u = inv.getArgument(0);
            setId(u, 5L);
            return u;
        });

        Long id = authService.register(new AuthDtos.RegisterRequest("new@whisky.com", "password123"));

        assertThat(id).isEqualTo(5L);
    }

    @Test
    void register_throws_when_email_already_registered() {
        when(userRepository.existsByEmail("dup@whisky.com")).thenReturn(true);

        assertThatThrownBy(() -> authService.register(new AuthDtos.RegisterRequest("dup@whisky.com", "password123")))
                .isInstanceOf(DuplicateEmailException.class);
    }

    @Test
    void login_returns_a_token_for_correct_credentials() throws Exception {
        User user = new User("demo@whisky.com", passwordEncoder.encode("password123"), java.time.LocalDateTime.now());
        setId(user, 1L);
        when(userRepository.findByEmail("demo@whisky.com")).thenReturn(Optional.of(user));
        when(jwtTokenProvider.generateToken(1L, "demo@whisky.com")).thenReturn("signed.jwt.token");

        var response = authService.login(new AuthDtos.LoginRequest("demo@whisky.com", "password123"));

        assertThat(response.token()).isEqualTo("signed.jwt.token");
        assertThat(response.email()).isEqualTo("demo@whisky.com");
    }

    @Test
    void login_throws_when_password_is_wrong() {
        User user = new User("demo@whisky.com", passwordEncoder.encode("password123"), java.time.LocalDateTime.now());
        when(userRepository.findByEmail("demo@whisky.com")).thenReturn(Optional.of(user));

        assertThatThrownBy(() -> authService.login(new AuthDtos.LoginRequest("demo@whisky.com", "wrong")))
                .isInstanceOf(InvalidCredentialsException.class);
    }

    @Test
    void login_throws_when_email_unknown() {
        when(userRepository.findByEmail("nobody@whisky.com")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> authService.login(new AuthDtos.LoginRequest("nobody@whisky.com", "password123")))
                .isInstanceOf(InvalidCredentialsException.class);
    }

    private static void setId(Object entity, Long id) throws Exception {
        Field f = entity.getClass().getDeclaredField("id");
        f.setAccessible(true);
        f.set(entity, id);
    }
}
