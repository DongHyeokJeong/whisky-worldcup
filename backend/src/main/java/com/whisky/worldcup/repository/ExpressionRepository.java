package com.whisky.worldcup.repository;

import com.whisky.worldcup.domain.Expression;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExpressionRepository extends JpaRepository<Expression, Long> {

    List<Expression> findByBrandId(Long brandId);

    List<Expression> findByPriceBand(Integer priceBand);

    List<Expression> findByBrandIdIn(List<Long> brandIds);
}
