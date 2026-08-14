package com.whisky.worldcup.service;

import com.whisky.worldcup.domain.Distillery;
import com.whisky.worldcup.dto.DistilleryDto;
import com.whisky.worldcup.exception.DistilleryNotFoundException;
import com.whisky.worldcup.repository.DistilleryRepository;
import java.util.Map;
import java.util.function.Function;
import org.springframework.stereotype.Service;

@Service
public class DistilleryService {

    private final DistilleryRepository distilleryRepository;

    public DistilleryService(DistilleryRepository distilleryRepository) {
        this.distilleryRepository = distilleryRepository;
    }

    public DistilleryDto getByBrandName(String brandName) {
        return distilleryRepository.findByBrandNameEn(brandName)
                .map(DistilleryDto::from)
                .orElseThrow(() -> new DistilleryNotFoundException(brandName));
    }

    // Used by ExcelExportService (F-25 Sheet 2) to join distillery rows to brands.
    public Map<String, DistilleryDto> getAllAsMapByBrandName() {
        return distilleryRepository.findAll().stream()
                .collect(java.util.stream.Collectors.toMap(
                        (Distillery d) -> d.getBrand().getNameEn(),
                        DistilleryDto::from));
    }
}
