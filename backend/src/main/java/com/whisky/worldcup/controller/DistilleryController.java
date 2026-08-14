package com.whisky.worldcup.controller;

import com.whisky.worldcup.dto.DistilleryDto;
import com.whisky.worldcup.service.DistilleryService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/distilleries")
public class DistilleryController {

    private final DistilleryService distilleryService;

    public DistilleryController(DistilleryService distilleryService) {
        this.distilleryService = distilleryService;
    }

    @GetMapping("/{brandName}")
    public DistilleryDto getDistillery(@PathVariable String brandName) {
        return distilleryService.getByBrandName(brandName);
    }
}
