package com.whisky.worldcup.controller;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.whisky.worldcup.security.JwtTokenProvider;
import com.whisky.worldcup.service.ExcelExportService;
import com.whisky.worldcup.service.WhiskyService;
import com.whisky.worldcup.service.DistilleryService;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(controllers = AdminExportController.class)
@AutoConfigureMockMvc(addFilters = false)
class AdminExportControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private WhiskyService whiskyService;

    @MockBean
    private DistilleryService distilleryService;

    @MockBean
    private ExcelExportService excelExportService;

    @MockBean
    private JwtTokenProvider jwtTokenProvider;

    @Test
    void exportWhiskies_returns_xlsx_content_type_and_attachment_header() throws Exception {
        when(whiskyService.getAllWhiskies(null, null)).thenReturn(List.of());
        when(excelExportService.export(List.of(), Map.of())).thenReturn(new byte[]{1, 2, 3});

        mockMvc.perform(get("/api/admin/export/whiskies"))
                .andExpect(status().isOk())
                .andExpect(header().string("Content-Type",
                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
                .andExpect(header().string("Content-Disposition",
                        org.hamcrest.Matchers.containsString("attachment; filename=\"whisky-list-")))
                .andExpect(content().bytes(new byte[]{1, 2, 3}));
    }
}
