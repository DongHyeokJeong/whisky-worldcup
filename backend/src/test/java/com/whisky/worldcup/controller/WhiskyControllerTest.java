package com.whisky.worldcup.controller;

import static org.hamcrest.Matchers.is;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.whisky.worldcup.dto.BrandDto;
import com.whisky.worldcup.dto.ExpressionDto;
import com.whisky.worldcup.exception.WhiskyNotFoundException;
import com.whisky.worldcup.security.JwtTokenProvider;
import com.whisky.worldcup.service.WhiskyService;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

// addFilters = false skips running the security filter chain, but the slice
// still needs to *wire* JwtAuthenticationFilter (WebMvcTest always retains
// Filter beans) — so its JwtTokenProvider dependency is mocked here too.
@WebMvcTest(controllers = WhiskyController.class)
@AutoConfigureMockMvc(addFilters = false)
class WhiskyControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private WhiskyService whiskyService;

    @MockBean
    private JwtTokenProvider jwtTokenProvider;

    @Test
    void getWhiskies_returns_200_with_brand_list() throws Exception {
        BrandDto brand = new BrandDto(1L, "Macallan", "맥캘란", "Scotch Single Malt", "Scotland", "🥃",
                List.of(new ExpressionDto(10L, "12 Sherry Oak", "12 셰리오크", 3, "note")));
        when(whiskyService.getAllWhiskies(null, null)).thenReturn(List.of(brand));

        mockMvc.perform(get("/api/whiskies"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].brand", is("Macallan")))
                .andExpect(jsonPath("$[0].exps[0].en", is("12 Sherry Oak")));
    }

    @Test
    void getWhiskies_forwards_category_and_priceBand_filters() throws Exception {
        when(whiskyService.getAllWhiskies(eq("Bourbon"), eq(3))).thenReturn(List.of());

        mockMvc.perform(get("/api/whiskies").param("category", "Bourbon").param("priceBand", "3"))
                .andExpect(status().isOk());
    }

    @Test
    void getWhiskyById_returns_the_expression() throws Exception {
        when(whiskyService.getExpressionById(10L)).thenReturn(new ExpressionDto(10L, "12", "12년", 3, "note"));

        mockMvc.perform(get("/api/whiskies/10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.en", is("12")));
    }

    @Test
    void getWhiskyById_returns_404_when_missing() throws Exception {
        when(whiskyService.getExpressionById(999L)).thenThrow(new WhiskyNotFoundException(999L));

        mockMvc.perform(get("/api/whiskies/999"))
                .andExpect(status().isNotFound());
    }
}
