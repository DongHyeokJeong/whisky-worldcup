package com.whisky.worldcup.dto;

public record RankingDto(String championEn, String championKr, Long winCount) {

    public static RankingDto from(RankingProjection p) {
        return new RankingDto(p.getChampionNameEn(), p.getChampionNameKr(), p.getWinCount());
    }
}
