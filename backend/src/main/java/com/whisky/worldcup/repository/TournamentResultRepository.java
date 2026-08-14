package com.whisky.worldcup.repository;

import com.whisky.worldcup.domain.TournamentResult;
import com.whisky.worldcup.dto.RankingProjection;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface TournamentResultRepository extends JpaRepository<TournamentResult, Long> {

    List<TournamentResult> findByUserIdOrderByPlayedAtDesc(Long userId);

    @Query("""
        select r.championNameEn as championNameEn, r.championNameKr as championNameKr, count(r) as winCount
        from TournamentResult r
        group by r.championNameEn, r.championNameKr
        order by count(r) desc
        """)
    List<RankingProjection> aggregateChampionWinCounts();
}
