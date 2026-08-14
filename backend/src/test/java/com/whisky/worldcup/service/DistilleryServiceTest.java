package com.whisky.worldcup.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

import com.whisky.worldcup.domain.Brand;
import com.whisky.worldcup.domain.Distillery;
import com.whisky.worldcup.exception.DistilleryNotFoundException;
import com.whisky.worldcup.repository.DistilleryRepository;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class DistilleryServiceTest {

    @Mock
    private DistilleryRepository distilleryRepository;

    @Test
    void getByBrandName_returns_the_distillery_info() {
        DistilleryService service = new DistilleryService(distilleryRepository);
        Brand macallan = new Brand("Macallan", "맥캘란", "Scotch Single Malt", "Scotland", "🥃");
        Distillery distillery = new Distillery(macallan, 1824, "스페이사이드", "character", "style", "trivia");
        when(distilleryRepository.findByBrandNameEn("Macallan")).thenReturn(Optional.of(distillery));

        var dto = service.getByBrandName("Macallan");

        assertThat(dto.founded()).isEqualTo(1824);
        assertThat(dto.region()).isEqualTo("스페이사이드");
    }

    @Test
    void getByBrandName_throws_when_missing() {
        DistilleryService service = new DistilleryService(distilleryRepository);
        when(distilleryRepository.findByBrandNameEn("Unknown")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.getByBrandName("Unknown"))
                .isInstanceOf(DistilleryNotFoundException.class);
    }

    @Test
    void getAllAsMapByBrandName_keys_each_entry_by_brand_nameEn() {
        DistilleryService service = new DistilleryService(distilleryRepository);
        Brand macallan = new Brand("Macallan", "맥캘란", "Scotch Single Malt", "Scotland", "🥃");
        Distillery distillery = new Distillery(macallan, 1824, "스페이사이드", "character", "style", "trivia");
        when(distilleryRepository.findAll()).thenReturn(java.util.List.of(distillery));

        var map = service.getAllAsMapByBrandName();

        assertThat(map).containsOnlyKeys("Macallan");
        assertThat(map.get("Macallan").founded()).isEqualTo(1824);
    }
}
