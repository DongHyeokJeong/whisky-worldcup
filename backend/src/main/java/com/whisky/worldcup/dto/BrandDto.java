package com.whisky.worldcup.dto;

import com.whisky.worldcup.domain.Brand;
import java.util.List;

public record BrandDto(Long id, String brand, String kr, String cat, String country, String icon,
                        List<ExpressionDto> exps) {

    public static BrandDto from(Brand b, List<ExpressionDto> exps) {
        return new BrandDto(b.getId(), b.getNameEn(), b.getNameKr(), b.getCategory(), b.getCountry(), b.getIcon(), exps);
    }
}
