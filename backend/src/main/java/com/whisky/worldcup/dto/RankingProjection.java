package com.whisky.worldcup.dto;

// JPA interface projection backing TournamentResultRepository#aggregateChampionWinCounts.
public interface RankingProjection {
    String getChampionNameEn();

    String getChampionNameKr();

    Long getWinCount();
}
