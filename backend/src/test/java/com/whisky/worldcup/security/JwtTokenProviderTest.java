package com.whisky.worldcup.security;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class JwtTokenProviderTest {

    private final JwtTokenProvider provider = new JwtTokenProvider(
            "test-only-secret-key-that-is-long-enough-for-hmac-sha256-please", 60_000L
    );

    @Test
    void generateToken_produces_a_token_that_validates_and_roundtrips_claims() {
        String token = provider.generateToken(42L, "demo@whisky.com");

        assertThat(provider.validateToken(token)).isTrue();
        assertThat(provider.getUserId(token)).isEqualTo(42L);
        assertThat(provider.getEmail(token)).isEqualTo("demo@whisky.com");
    }

    @Test
    void validateToken_rejects_a_tampered_token() {
        String token = provider.generateToken(1L, "a@b.com");
        String tampered = token.substring(0, token.length() - 2) + "xx";

        assertThat(provider.validateToken(tampered)).isFalse();
    }

    @Test
    void validateToken_rejects_garbage_input() {
        assertThat(provider.validateToken("not-a-jwt")).isFalse();
    }
}
