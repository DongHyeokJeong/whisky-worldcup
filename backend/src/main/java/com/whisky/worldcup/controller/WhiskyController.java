package com.whisky.worldcup.controller;

import com.whisky.worldcup.dto.BrandDto;
import com.whisky.worldcup.dto.ExpressionDto;
import com.whisky.worldcup.service.WhiskyService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/whiskies")
public class WhiskyController {

    private final WhiskyService whiskyService;

    public WhiskyController(WhiskyService whiskyService) {
        this.whiskyService = whiskyService;
    }

    @GetMapping
    public List<BrandDto> getWhiskies(@RequestParam(required = false) String category,
                                       @RequestParam(required = false) Integer priceBand) {
        return whiskyService.getAllWhiskies(category, priceBand);
    }

    @GetMapping("/{id}")
    public ExpressionDto getWhisky(@PathVariable Long id) {
        return whiskyService.getExpressionById(id);
    }
}
