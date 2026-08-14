package com.whisky.worldcup.controller;

import static org.hamcrest.Matchers.is;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.whisky.worldcup.dto.DistilleryDto;
import com.whisky.worldcup.exception.DistilleryNotFoundException;
import com.whisky.worldcup.security.JwtTokenProvider;
import com.whisky.worldcup.service.DistilleryService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(controllers = DistilleryController.class)
@AutoConfigureMockMvc(addFilters = false)
class DistilleryControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private DistilleryService distilleryService;

    @MockBean
    private JwtTokenProvider jwtTokenProvider;

    @Test
    void getDistillery_returns_200() throws Exception {
        when(distilleryService.getByBrandName("Macallan"))
                .thenReturn(new DistilleryDto(1824, "스페이사이드", "character", "style", "trivia"));

        mockMvc.perform(get("/api/distilleries/Macallan"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.founded", is(1824)));
    }

    @Test
    void getDistillery_returns_404_when_missing() throws Exception {
        when(distilleryService.getByBrandName("Unknown")).thenThrow(new DistilleryNotFoundException("Unknown"));

        mockMvc.perform(get("/api/distilleries/Unknown"))
                .andExpect(status().isNotFound());
    }
}
