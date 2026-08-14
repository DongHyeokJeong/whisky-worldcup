package com.whisky.worldcup.service;

import com.whisky.worldcup.domain.Brand;
import com.whisky.worldcup.domain.Expression;
import com.whisky.worldcup.dto.BrandDto;
import com.whisky.worldcup.dto.ExpressionDto;
import com.whisky.worldcup.exception.WhiskyNotFoundException;
import com.whisky.worldcup.repository.BrandRepository;
import com.whisky.worldcup.repository.ExpressionRepository;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;

@Service
public class WhiskyService {

    private final BrandRepository brandRepository;
    private final ExpressionRepository expressionRepository;

    public WhiskyService(BrandRepository brandRepository, ExpressionRepository expressionRepository) {
        this.brandRepository = brandRepository;
        this.expressionRepository = expressionRepository;
    }

    /**
     * Returns every brand with its expressions, optionally filtered by category
     * and/or price band. When priceBand is set, brands with no expression in
     * that band are dropped entirely rather than returned with an empty list.
     */
    public List<BrandDto> getAllWhiskies(String category, Integer priceBand) {
        List<Brand> brands = (category == null || category.isBlank())
                ? brandRepository.findAll()
                : brandRepository.findByCategory(category);

        List<Long> brandIds = brands.stream().map(Brand::getId).toList();
        Map<Long, List<Expression>> expressionsByBrand = expressionRepository.findByBrandIdIn(brandIds).stream()
                .collect(Collectors.groupingBy(e -> e.getBrand().getId()));

        return brands.stream()
                .map(b -> {
                    List<Expression> exps = expressionsByBrand.getOrDefault(b.getId(), List.of());
                    if (priceBand != null) {
                        exps = exps.stream().filter(e -> priceBand.equals(e.getPriceBand())).toList();
                    }
                    return new BrandAndExpressions(b, exps);
                })
                .filter(be -> priceBand == null || !be.expressions().isEmpty())
                .map(be -> BrandDto.from(be.brand(), be.expressions().stream().map(ExpressionDto::from).toList()))
                .toList();
    }

    public ExpressionDto getExpressionById(Long id) {
        Expression expression = expressionRepository.findById(id)
                .orElseThrow(() -> new WhiskyNotFoundException(id));
        return ExpressionDto.from(expression);
    }

    private record BrandAndExpressions(Brand brand, List<Expression> expressions) {
    }
}
