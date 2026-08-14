package com.whisky.worldcup.controller;

import static org.hamcrest.Matchers.is;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.whisky.worldcup.dto.AuthDtos;
import com.whisky.worldcup.exception.InvalidCredentialsException;
import com.whisky.worldcup.security.JwtTokenProvider;
import com.whisky.worldcup.service.AuthService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(controllers = AuthController.class)
@AutoConfigureMockMvc(addFilters = false)
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private AuthService authService;

    @MockBean
    private JwtTokenProvider jwtTokenProvider;

    @Test
    void login_returns_token_on_success() throws Exception {
        when(authService.login(any())).thenReturn(new AuthDtos.LoginResponse("jwt-token", "demo@whisky.com"));

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(new AuthDtos.LoginRequest("demo@whisky.com", "password123"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token", is("jwt-token")));
    }

    @Test
    void login_returns_401_on_invalid_credentials() throws Exception {
        when(authService.login(any())).thenThrow(new InvalidCredentialsException());

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(new AuthDtos.LoginRequest("demo@whisky.com", "wrong"))))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void register_returns_201_with_new_user_id() throws Exception {
        when(authService.register(any())).thenReturn(7L);

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(new AuthDtos.RegisterRequest("new@whisky.com", "password123"))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id", is(7)));
    }
}
