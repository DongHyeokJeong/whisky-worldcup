package com.whisky.worldcup.controller;

import com.whisky.worldcup.service.DistilleryService;
import com.whisky.worldcup.service.ExcelExportService;
import com.whisky.worldcup.service.WhiskyService;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AdminExportController {

    private static final DateTimeFormatter FILENAME_DATE = DateTimeFormatter.ofPattern("yyyyMMdd");
    private static final MediaType XLSX = MediaType.parseMediaType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");

    private final WhiskyService whiskyService;
    private final DistilleryService distilleryService;
    private final ExcelExportService excelExportService;

    public AdminExportController(WhiskyService whiskyService, DistilleryService distilleryService,
                                  ExcelExportService excelExportService) {
        this.whiskyService = whiskyService;
        this.distilleryService = distilleryService;
        this.excelExportService = excelExportService;
    }

    // F-23~F-27: whisky-list-{YYYYMMDD}.xlsx download, no auth required (F-28).
    @GetMapping("/api/admin/export/whiskies")
    public ResponseEntity<byte[]> exportWhiskies() {
        byte[] workbook = excelExportService.export(
                whiskyService.getAllWhiskies(null, null),
                distilleryService.getAllAsMapByBrandName());

        String filename = "whisky-list-" + LocalDate.now().format(FILENAME_DATE) + ".xlsx";
        return ResponseEntity.ok()
                .contentType(XLSX)
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                .body(workbook);
    }
}
