package com.saho.foundation.service;

import com.saho.foundation.dto.StudentDTO;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.List;

@Service
@Slf4j
public class ExcelExportService {

    public byte[] exportStudentsToExcel(List<StudentDTO> students) {
        try (Workbook workbook = new XSSFWorkbook();
             ByteArrayOutputStream out = new ByteArrayOutputStream()) {

            Sheet sheet = workbook.createSheet("Students");

            CellStyle headerStyle = workbook.createCellStyle();
            Font headerFont = workbook.createFont();
            headerFont.setBold(true);
            headerStyle.setFont(headerFont);
            headerStyle.setFillForegroundColor(IndexedColors.LIGHT_BLUE.getIndex());
            headerStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

            String[] headers = {
                "S.No", "SAHO ID", "Name", "Gender", "Age", "Class",
                "Orphan Status", "Guardian Name", "Caste", "Village",
                "Mandal", "District", "State", "Sponsor"
            };

            Row headerRow = sheet.createRow(0);
            for (int i = 0; i < headers.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(headers[i]);
                cell.setCellStyle(headerStyle);
            }

            int rowNum = 1;
            int sno = 1;
            for (StudentDTO student : students) {
                Row row = sheet.createRow(rowNum++);
                row.createCell(0).setCellValue(sno++);
                row.createCell(1).setCellValue(student.getSahoId() != null ? student.getSahoId() : "");
                row.createCell(2).setCellValue(student.getName() != null ? student.getName() : "");
                row.createCell(3).setCellValue(student.getGender() != null ? student.getGender() : "");
                row.createCell(4).setCellValue(student.getAge() != null ? student.getAge() : 0);
                row.createCell(5).setCellValue(student.getStudentClass() != null ? student.getStudentClass() : "");
                row.createCell(6).setCellValue(student.getOrphanStatus() != null ? student.getOrphanStatus().name() : "");
                row.createCell(7).setCellValue(student.getGuardianName() != null ? student.getGuardianName() : "");
                row.createCell(8).setCellValue(student.getCaste() != null ? student.getCaste() : "");
                row.createCell(9).setCellValue(student.getVillageName() != null ? student.getVillageName() : "");
                row.createCell(10).setCellValue(student.getMandalName() != null ? student.getMandalName() : "");
                row.createCell(11).setCellValue(student.getDistrictName() != null ? student.getDistrictName() : "");
                row.createCell(12).setCellValue(student.getStateName() != null ? student.getStateName() : "");
                row.createCell(13).setCellValue(student.getSponsorName() != null ? student.getSponsorName() : "");
            }

            for (int i = 0; i < headers.length; i++) {
                sheet.autoSizeColumn(i);
            }

            workbook.write(out);
            return out.toByteArray();
        } catch (IOException e) {
            log.error("Error exporting to Excel", e);
            throw new RuntimeException("Failed to export students to Excel");
        }
    }
}
