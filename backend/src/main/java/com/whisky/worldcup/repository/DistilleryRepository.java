package com.whisky.worldcup.repository;

import com.whisky.worldcup.domain.Distillery;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DistilleryRepository extends JpaRepository<Distillery, Long> {

    Optional<Distillery> findByBrandNameEn(String brandNameEn);
}
