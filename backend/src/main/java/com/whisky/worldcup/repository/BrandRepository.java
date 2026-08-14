package com.whisky.worldcup.repository;

import com.whisky.worldcup.domain.Brand;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BrandRepository extends JpaRepository<Brand, Long> {

    List<Brand> findByCategory(String category);

    Optional<Brand> findByNameEn(String nameEn);
}
