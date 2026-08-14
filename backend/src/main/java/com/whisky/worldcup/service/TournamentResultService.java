package com.whisky.worldcup.service;

import com.whisky.worldcup.domain.ResultPath;
import com.whisky.worldcup.domain.TournamentResult;
import com.whisky.worldcup.dto.RankingDto;
import com.whisky.worldcup.dto.TournamentResultRequest;
import com.whisky.worldcup.dto.TournamentResultResponse;
import com.whisky.worldcup.exception.InvalidTournamentResultException;
import com.whisky.worldcup.repository.ResultPathRepository;
import com.whisky.worldcup.repository.TournamentResultRepository;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TournamentResultService {

    private final TournamentResultRepository tournamentResultRepository;
    private final ResultPathRepository resultPathRepository;

    public TournamentResultService(TournamentResultRepository tournamentResultRepository,
                                    ResultPathRepository resultPathRepository) {
        this.tournamentResultRepository = tournamentResultRepository;
        this.resultPathRepository = resultPathRepository;
    }

    @Transactional
    public Long saveResult(TournamentResultRequest request, Long userId) {
        if (request.championEn() == null || request.championEn().isBlank()) {
            throw new InvalidTournamentResultException("championEn is required");
        }

        TournamentResult result = new TournamentResult(
                request.championEn(), request.championKr(), request.championExpressionId(),
                request.bracketSize(), LocalDateTime.now(), userId
        );
        TournamentResult saved = tournamentResultRepository.save(result);

        if (request.path() != null) {
            for (TournamentResultRequest.PathStep step : request.path()) {
                resultPathRepository.save(new ResultPath(saved, step.s(), step.w(), step.l()));
            }
        }

        return saved.getId();
    }

    public List<RankingDto> getRankings() {
        return tournamentResultRepository.aggregateChampionWinCounts().stream()
                .map(RankingDto::from)
                .toList();
    }

    public List<TournamentResultResponse> getHistory(Long userId) {
        return tournamentResultRepository.findByUserIdOrderByPlayedAtDesc(userId).stream()
                .map(TournamentResultResponse::from)
                .toList();
    }
}
