package com.whisky.worldcup.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.whisky.worldcup.dto.BrandDto;
import com.whisky.worldcup.dto.DistilleryDto;
import com.whisky.worldcup.dto.ExpressionDto;
import java.io.ByteArrayInputStream;
import java.util.List;
import java.util.Map;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.junit.jupiter.api.Test;

class ExcelExportServiceTest {

    private final ExcelExportService service = new ExcelExportService();

    @Test
    void export_produces_two_sheets_with_header_and_matching_row_counts() throws Exception {
        BrandDto macallan = new BrandDto(1L, "Macallan", "맥캘란", "Scotch Single Malt", "Scotland", "🥃", List.of(
                new ExpressionDto(10L, "12 Sherry Oak", "12 셰리오크", 3, "note1"),
                new ExpressionDto(11L, "18 Sherry Oak", "18 셰리오크", 5, "note2")
        ));
        BrandDto ardbeg = new BrandDto(2L, "Ardbeg", "아드벡", "Peated Islay", "Scotland", "🔥", List.of(
                new ExpressionDto(20L, "10", "10년", 3, "note3")
        ));
        Map<String, DistilleryDto> distilleries = Map.of(
                "Macallan", new DistilleryDto(1824, "스페이사이드", "character", "style", "trivia"),
                "Ardbeg", new DistilleryDto(1815, "아일라", "character2", "style2", null)
        );

        byte[] bytes = service.export(List.of(macallan, ardbeg), distilleries);

        try (XSSFWorkbook wb = new XSSFWorkbook(new ByteArrayInputStream(bytes))) {
            assertThat(wb.getNumberOfSheets()).isEqualTo(2);

            Sheet whiskyList = wb.getSheet("위스키 목록");
            assertThat(whiskyList).isNotNull();
            Row header1 = whiskyList.getRow(0);
            assertThat(header1.getCell(0).getStringCellValue()).isEqualTo("브랜드(영)");
            // 3 data rows (2 Macallan expressions + 1 Ardbeg) + 1 header row
            assertThat(whiskyList.getLastRowNum()).isEqualTo(3);

            Sheet distillerySheet = wb.getSheet("증류소 정보");
            assertThat(distillerySheet).isNotNull();
            Row header2 = distillerySheet.getRow(0);
            assertThat(header2.getCell(0).getStringCellValue()).isEqualTo("브랜드(영)");
            // 2 brands + 1 header row
            assertThat(distillerySheet.getLastRowNum()).isEqualTo(2);
        }
    }

    @Test
    void export_header_row_is_bold() throws Exception {
        byte[] bytes = service.export(List.of(), Map.of());

        try (XSSFWorkbook wb = new XSSFWorkbook(new ByteArrayInputStream(bytes))) {
            Row header = wb.getSheet("위스키 목록").getRow(0);
            org.apache.poi.xssf.usermodel.XSSFCellStyle style =
                    (org.apache.poi.xssf.usermodel.XSSFCellStyle) header.getCell(0).getCellStyle();
            assertThat(style.getFont().getBold()).isTrue();
        }
    }
}
