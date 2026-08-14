package com.whisky.worldcup.controller;

import com.whisky.worldcup.dto.RankingDto;
import com.whisky.worldcup.service.TournamentResultService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RankingController {

    private final TournamentResultService tournamentResultService;

    public RankingController(TournamentResultService tournamentResultService) {
        this.tournamentResultService = tournamentResultService;
    }

    @GetMapping("/api/rankings")
    public List<RankingDto> getRankings() {
        return tournamentResultService.getRankings();
    }
}
