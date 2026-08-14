package com.whisky.worldcup.dto;

import com.whisky.worldcup.domain.Distillery;

public record DistilleryDto(Integer founded, String region, String character, String style, String trivia) {

    public static DistilleryDto from(Distillery d) {
        return new DistilleryDto(d.getFounded(), d.getRegion(), d.getCharacter(), d.getStyle(), d.getTrivia());
    }
}
