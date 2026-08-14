package com.whisky.worldcup.repository;

import static org.assertj.core.api.Assertions.assertThat;

import com.whisky.worldcup.domain.Brand;
import com.whisky.worldcup.domain.Expression;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.context.TestPropertySource;

// SQL init is disabled here so the large data.sql seed (110 brands / 351
// expressions) doesn't run and collide with this test's own unique-key rows.
@DataJpaTest
@TestPropertySource(properties = "spring.sql.init.mode=never")
class WhiskyRepositoryTest {

    @Autowired
    private BrandRepository brandRepository;

    @Autowired
    private ExpressionRepository expressionRepository;

    @Test
    void findByCategory_returns_only_brands_in_that_category() {
        Brand macallan = brandRepository.save(new Brand("Macallan", "맥캘란", "Scotch Single Malt", "Scotland", "🥃"));
        brandRepository.save(new Brand("Ardbeg", "아드벡", "Peated Islay", "Scotland", "🔥"));

        var result = brandRepository.findByCategory("Scotch Single Malt");

        assertThat(result).extracting(Brand::getNameEn).containsExactly("Macallan");
        assertThat(result.get(0).getId()).isEqualTo(macallan.getId());
    }

    @Test
    void findByPriceBand_returns_only_matching_expressions() {
        Brand macallan = brandRepository.save(new Brand("Macallan", "맥캘란", "Scotch Single Malt", "Scotland", "🥃"));
        expressionRepository.save(new Expression(macallan, "12", "12년", 3, "note"));
        expressionRepository.save(new Expression(macallan, "18", "18년", 5, "note"));

        var result = expressionRepository.findByPriceBand(5);

        assertThat(result).extracting(Expression::getNameEn).containsExactly("18");
    }
}
