package com.whisky.worldcup.dto;

import com.whisky.worldcup.domain.TournamentResult;
import java.time.LocalDateTime;

public record TournamentResultResponse(Long id, String championEn, String championKr, Integer bracketSize,
                                        LocalDateTime playedAt) {

    public static TournamentResultResponse from(TournamentResult r) {
        return new TournamentResultResponse(r.getId(), r.getChampionNameEn(), r.getChampionNameKr(),
                r.getBracketSize(), r.getPlayedAt());
    }
}
