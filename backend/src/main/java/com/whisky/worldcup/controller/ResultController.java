package com.whisky.worldcup.controller;

import com.whisky.worldcup.dto.TournamentResultRequest;
import com.whisky.worldcup.dto.TournamentResultResponse;
import com.whisky.worldcup.service.TournamentResultService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ResultController {

    private final TournamentResultService tournamentResultService;

    public ResultController(TournamentResultService tournamentResultService) {
        this.tournamentResultService = tournamentResultService;
    }

    // F-19/B-3: open to anonymous play (7.2), but associates the result with
    // the caller's userId when a valid JWT was supplied (JwtAuthenticationFilter).
    @PostMapping("/api/results")
    public Map<String, Long> saveResult(@Valid @RequestBody TournamentResultRequest request) {
        Long id = tournamentResultService.saveResult(request, currentUserId());
        return Map.of("id", id);
    }

    // B-5: requires auth — enforced by SecurityConfig (/api/me/** -> authenticated()).
    @GetMapping("/api/me/history")
    public List<TournamentResultResponse> myHistory() {
        return tournamentResultService.getHistory(currentUserId());
    }

    private Long currentUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.getPrincipal() instanceof Long userId) {
            return userId;
        }
        return null;
    }
}
