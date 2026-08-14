package com.whisky.worldcup.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.util.List;

public record TournamentResultRequest(
        @NotBlank String championEn,
        @NotBlank String championKr,
        Long championExpressionId,
        @NotNull @Positive Integer bracketSize,
        List<PathStep> path
) {
    public record PathStep(@NotBlank String w, @NotBlank String l, @NotBlank String s) {
    }
}
