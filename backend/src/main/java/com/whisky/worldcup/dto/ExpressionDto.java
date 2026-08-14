package com.whisky.worldcup.dto;

import com.whisky.worldcup.domain.Expression;

public record ExpressionDto(Long id, String en, String kr, Integer p, String note) {

    public static ExpressionDto from(Expression e) {
        return new ExpressionDto(e.getId(), e.getNameEn(), e.getNameKr(), e.getPriceBand(), e.getNote());
    }
}
