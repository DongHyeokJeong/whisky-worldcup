package com.whisky.worldcup.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "result_path")
public class ResultPath {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "result_id", nullable = false)
    private TournamentResult result;

    @Column(name = "round_name", nullable = false)
    private String roundName;

    // Display names rather than FK ids — a match participant may be a
    // session-only custom entry that was never persisted (SPEC 3.5).
    @Column(name = "winner_name", nullable = false)
    private String winnerName;

    @Column(name = "loser_name", nullable = false)
    private String loserName;

    protected ResultPath() {
    }

    public ResultPath(TournamentResult result, String roundName, String winnerName, String loserName) {
        this.result = result;
        this.roundName = roundName;
        this.winnerName = winnerName;
        this.loserName = loserName;
    }

    public Long getId() {
        return id;
    }

    public TournamentResult getResult() {
        return result;
    }

    public String getRoundName() {
        return roundName;
    }

    public String getWinnerName() {
        return winnerName;
    }

    public String getLoserName() {
        return loserName;
    }
}
