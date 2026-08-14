package com.whisky.worldcup.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;

import com.whisky.worldcup.domain.Brand;
import com.whisky.worldcup.domain.Expression;
import com.whisky.worldcup.dto.BrandDto;
import com.whisky.worldcup.exception.WhiskyNotFoundException;
import com.whisky.worldcup.repository.BrandRepository;
import com.whisky.worldcup.repository.ExpressionRepository;
import java.lang.reflect.Field;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class WhiskyServiceTest {

    @Mock
    private BrandRepository brandRepository;

    @Mock
    private ExpressionRepository expressionRepository;

    private WhiskyService whiskyService;

    private Brand macallan;
    private Brand ardbeg;
    private Expression macallan12;
    private Expression ardbeg10;

    @BeforeEach
    void setUp() throws Exception {
        whiskyService = new WhiskyService(brandRepository, expressionRepository);

        macallan = new Brand("Macallan", "맥캘란", "Scotch Single Malt", "Scotland", "🥃");
        ardbeg = new Brand("Ardbeg", "아드벡", "Peated Islay", "Scotland", "🔥");
        setId(macallan, 1L);
        setId(ardbeg, 2L);

        macallan12 = new Expression(macallan, "12 Sherry Oak", "12 셰리오크", 3, "note");
        ardbeg10 = new Expression(ardbeg, "10", "10년", 3, "note");
        setId(macallan12, 10L);
        setId(ardbeg10, 20L);
    }

    private static void setId(Object entity, Long id) throws Exception {
        Field f = entity.getClass().getDeclaredField("id");
        f.setAccessible(true);
        f.set(entity, id);
    }

    @Test
    void getAllWhiskies_returns_every_brand_with_its_expressions() {
        when(brandRepository.findAll()).thenReturn(List.of(macallan, ardbeg));
        when(expressionRepository.findByBrandIdIn(anyList())).thenReturn(List.of(macallan12, ardbeg10));

        List<BrandDto> result = whiskyService.getAllWhiskies(null, null);

        assertThat(result).hasSize(2);
        assertThat(result.get(0).brand()).isEqualTo("Macallan");
        assertThat(result.get(0).exps()).hasSize(1);
        assertThat(result.get(0).exps().get(0).en()).isEqualTo("12 Sherry Oak");
    }

    @Test
    void getAllWhiskies_filters_by_category() {
        when(brandRepository.findByCategory(eq("Peated Islay"))).thenReturn(List.of(ardbeg));
        when(expressionRepository.findByBrandIdIn(anyList())).thenReturn(List.of(ardbeg10));

        List<BrandDto> result = whiskyService.getAllWhiskies("Peated Islay", null);

        assertThat(result).hasSize(1);
        assertThat(result.get(0).brand()).isEqualTo("Ardbeg");
    }

    @Test
    void getAllWhiskies_filters_by_priceBand_and_drops_brands_with_no_matching_expression() {
        when(brandRepository.findAll()).thenReturn(List.of(macallan, ardbeg));
        when(expressionRepository.findByBrandIdIn(anyList())).thenReturn(List.of(macallan12, ardbeg10));

        List<BrandDto> result = whiskyService.getAllWhiskies(null, 5);

        assertThat(result).isEmpty();
    }

    @Test
    void getExpressionById_returns_the_expression() {
        when(expressionRepository.findById(10L)).thenReturn(Optional.of(macallan12));

        var dto = whiskyService.getExpressionById(10L);

        assertThat(dto.en()).isEqualTo("12 Sherry Oak");
        assertThat(dto.p()).isEqualTo(3);
    }

    @Test
    void getExpressionById_throws_when_missing() {
        when(expressionRepository.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> whiskyService.getExpressionById(999L))
                .isInstanceOf(WhiskyNotFoundException.class);
    }
}
