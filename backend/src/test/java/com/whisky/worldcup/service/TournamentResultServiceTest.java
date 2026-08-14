package com.whisky.worldcup.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.whisky.worldcup.domain.TournamentResult;
import com.whisky.worldcup.dto.RankingProjection;
import com.whisky.worldcup.dto.TournamentResultRequest;
import com.whisky.worldcup.exception.InvalidTournamentResultException;
import com.whisky.worldcup.repository.ResultPathRepository;
import com.whisky.worldcup.repository.TournamentResultRepository;
import java.lang.reflect.Field;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class TournamentResultServiceTest {

    @Mock
    private TournamentResultRepository tournamentResultRepository;

    @Mock
    private ResultPathRepository resultPathRepository;

    private TournamentResultService service;

    @BeforeEach
    void setUp() {
        service = new TournamentResultService(tournamentResultRepository, resultPathRepository);
    }

    @Test
    void saveResult_persists_the_result_and_every_path_step() throws Exception {
        TournamentResultRequest request = new TournamentResultRequest(
                "Macallan 12 Sherry Oak", "맥캘란 12 셰리오크", 10L, 32,
                List.of(new TournamentResultRequest.PathStep("Macallan 12 Sherry Oak", "Ardbeg 10", "F"))
        );
        TournamentResult saved = new TournamentResult("x", "y", 10L, 32, java.time.LocalDateTime.now(), null);
        setId(saved, 100L);
        when(tournamentResultRepository.save(any())).thenReturn(saved);

        Long id = service.saveResult(request, null);

        assertThat(id).isEqualTo(100L);
        verify(tournamentResultRepository, times(1)).save(any());
        verify(resultPathRepository, times(1)).save(any());
    }

    @Test
    void saveResult_throws_when_champion_name_is_blank() {
        TournamentResultRequest request = new TournamentResultRequest("  ", "맥캘란", null, 32, List.of());

        assertThatThrownBy(() -> service.saveResult(request, null))
                .isInstanceOf(InvalidTournamentResultException.class);
    }

    @Test
    void getRankings_maps_projection_rows_in_repository_order() {
        RankingProjection p1 = mock(RankingProjection.class);
        when(p1.getChampionNameEn()).thenReturn("Macallan 12");
        when(p1.getChampionNameKr()).thenReturn("맥캘란 12");
        when(p1.getWinCount()).thenReturn(5L);
        when(tournamentResultRepository.aggregateChampionWinCounts()).thenReturn(List.of(p1));

        var rankings = service.getRankings();

        assertThat(rankings).hasSize(1);
        assertThat(rankings.get(0).championEn()).isEqualTo("Macallan 12");
        assertThat(rankings.get(0).winCount()).isEqualTo(5L);
    }

    private static void setId(Object entity, Long id) throws Exception {
        Field f = entity.getClass().getDeclaredField("id");
        f.setAccessible(true);
        f.set(entity, id);
    }
}
