package com.whisky.worldcup.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;

@Entity
@Table(name = "tournament_result")
public class TournamentResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "champion_name_en", nullable = false)
    private String championNameEn;

    @Column(name = "champion_name_kr", nullable = false)
    private String championNameKr;

    // Nullable plain reference (not a hard FK) — the champion may be a
    // session-only custom entry (SPEC 3.5) that was never persisted as an Expression.
    @Column(name = "champion_expression_id")
    private Long championExpressionId;

    @Column(name = "bracket_size", nullable = false)
    private Integer bracketSize;

    @Column(name = "played_at", nullable = false)
    private LocalDateTime playedAt;

    @Column(name = "user_id")
    private Long userId;

    protected TournamentResult() {
    }

    public TournamentResult(String championNameEn, String championNameKr, Long championExpressionId,
                             Integer bracketSize, LocalDateTime playedAt, Long userId) {
        this.championNameEn = championNameEn;
        this.championNameKr = championNameKr;
        this.championExpressionId = championExpressionId;
        this.bracketSize = bracketSize;
        this.playedAt = playedAt;
        this.userId = userId;
    }

    public Long getId() {
        return id;
    }

    public String getChampionNameEn() {
        return championNameEn;
    }

    public String getChampionNameKr() {
        return championNameKr;
    }

    public Long getChampionExpressionId() {
        return championExpressionId;
    }

    public Integer getBracketSize() {
        return bracketSize;
    }

    public LocalDateTime getPlayedAt() {
        return playedAt;
    }

    public Long getUserId() {
        return userId;
    }
}
