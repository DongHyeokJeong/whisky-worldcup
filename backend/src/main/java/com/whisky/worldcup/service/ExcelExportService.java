package com.whisky.worldcup.service;

import com.whisky.worldcup.dto.BrandDto;
import com.whisky.worldcup.dto.DistilleryDto;
import com.whisky.worldcup.dto.ExpressionDto;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.UncheckedIOException;
import java.util.List;
import java.util.Map;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

/**
 * F-23~F-26: builds the two-sheet whisky-list.xlsx workbook (Apache POI).
 */
@Service
public class ExcelExportService {

    private static final String[] WHISKY_HEADERS = {
            "브랜드(영)", "브랜드(한)", "카테고리", "국가", "표현명(영)", "표현명(한)", "가격대(숫자)", "가격대(레이블)", "특징"
    };
    private static final String[] DISTILLERY_HEADERS = {
            "브랜드(영)", "브랜드(한)", "설립연도", "지역", "증류소 이야기", "테이스팅 경향", "재미있는 이야기"
    };
    private static final Map<Integer, String> PRICE_LABELS = Map.of(
            1, "~5만", 2, "5–10만", 3, "10–20만", 4, "20–30만", 5, "30만+"
    );

    public byte[] export(List<BrandDto> brands, Map<String, DistilleryDto> distilleryByBrandName) {
        try (XSSFWorkbook workbook = new XSSFWorkbook()) {
            CellStyle headerStyle = headerStyle(workbook);

            buildWhiskyListSheet(workbook, headerStyle, brands);
            buildDistillerySheet(workbook, headerStyle, brands, distilleryByBrandName);

            ByteArrayOutputStream out = new ByteArrayOutputStream();
            workbook.write(out);
            return out.toByteArray();
        } catch (IOException e) {
            throw new UncheckedIOException("Failed to build whisky export workbook", e);
        }
    }

    private void buildWhiskyListSheet(XSSFWorkbook workbook, CellStyle headerStyle, List<BrandDto> brands) {
        Sheet sheet = workbook.createSheet("위스키 목록");
        writeHeader(sheet, headerStyle, WHISKY_HEADERS);

        int rowIdx = 1;
        for (BrandDto brand : brands) {
            for (ExpressionDto exp : brand.exps()) {
                Row row = sheet.createRow(rowIdx++);
                row.createCell(0).setCellValue(brand.brand());
                row.createCell(1).setCellValue(brand.kr());
                row.createCell(2).setCellValue(brand.cat());
                row.createCell(3).setCellValue(brand.country());
                row.createCell(4).setCellValue(exp.en());
                row.createCell(5).setCellValue(exp.kr());
                row.createCell(6).setCellValue(exp.p());
                row.createCell(7).setCellValue(PRICE_LABELS.getOrDefault(exp.p(), ""));
                row.createCell(8).setCellValue(exp.note() == null ? "" : exp.note());
            }
        }
        for (int i = 0; i < WHISKY_HEADERS.length; i++) {
            sheet.autoSizeColumn(i);
        }
    }

    private void buildDistillerySheet(XSSFWorkbook workbook, CellStyle headerStyle, List<BrandDto> brands,
                                       Map<String, DistilleryDto> distilleryByBrandName) {
        Sheet sheet = workbook.createSheet("증류소 정보");
        writeHeader(sheet, headerStyle, DISTILLERY_HEADERS);

        int rowIdx = 1;
        for (BrandDto brand : brands) {
            DistilleryDto d = distilleryByBrandName.get(brand.brand());
            if (d == null) continue;
            Row row = sheet.createRow(rowIdx++);
            row.createCell(0).setCellValue(brand.brand());
            row.createCell(1).setCellValue(brand.kr());
            row.createCell(2).setCellValue(d.founded());
            row.createCell(3).setCellValue(d.region());
            row.createCell(4).setCellValue(d.character());
            row.createCell(5).setCellValue(d.style());
            row.createCell(6).setCellValue(d.trivia() == null ? "" : d.trivia());
        }
        for (int i = 0; i < DISTILLERY_HEADERS.length; i++) {
            sheet.autoSizeColumn(i);
        }
    }

    private void writeHeader(Sheet sheet, CellStyle headerStyle, String[] headers) {
        Row header = sheet.createRow(0);
        for (int i = 0; i < headers.length; i++) {
            Cell cell = header.createCell(i);
            cell.setCellValue(headers[i]);
            cell.setCellStyle(headerStyle);
        }
    }

    private CellStyle headerStyle(XSSFWorkbook workbook) {
        Font font = workbook.createFont();
        font.setBold(true);
        CellStyle style = workbook.createCellStyle();
        style.setFont(font);
        style.setFillForegroundColor(IndexedColors.LIGHT_ORANGE.getIndex());
        style.setFillPattern(org.apache.poi.ss.usermodel.FillPatternType.SOLID_FOREGROUND);
        return style;
    }
}
