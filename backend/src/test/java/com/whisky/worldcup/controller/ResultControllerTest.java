package com.whisky.worldcup.controller;

import static org.hamcrest.Matchers.is;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.isNull;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.whisky.worldcup.dto.RankingDto;
import com.whisky.worldcup.dto.TournamentResultRequest;
import com.whisky.worldcup.security.JwtTokenProvider;
import com.whisky.worldcup.service.TournamentResultService;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(controllers = {ResultController.class, RankingController.class})
@AutoConfigureMockMvc(addFilters = false)
class ResultControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private TournamentResultService tournamentResultService;

    @MockBean
    private JwtTokenProvider jwtTokenProvider;

    @Test
    void postResults_saves_and_returns_the_new_id() throws Exception {
        TournamentResultRequest request = new TournamentResultRequest(
                "Macallan 12", "맥캘란 12", null, 32,
                List.of(new TournamentResultRequest.PathStep("Macallan 12", "Ardbeg 10", "F"))
        );
        when(tournamentResultService.saveResult(any(), isNull())).thenReturn(100L);

        mockMvc.perform(post("/api/results")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id", is(100)));
    }

    @Test
    void postResults_rejects_blank_championEn() throws Exception {
        TournamentResultRequest request = new TournamentResultRequest("", "맥캘란 12", null, 32, List.of());

        mockMvc.perform(post("/api/results")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void getRankings_returns_200() throws Exception {
        when(tournamentResultService.getRankings())
                .thenReturn(List.of(new RankingDto("Macallan 12", "맥캘란 12", 7L)));

        mockMvc.perform(get("/api/rankings"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].winCount", is(7)));
    }
}
