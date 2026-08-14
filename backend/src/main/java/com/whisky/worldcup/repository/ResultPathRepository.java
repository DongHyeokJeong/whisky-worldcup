package com.whisky.worldcup.repository;

import com.whisky.worldcup.domain.ResultPath;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ResultPathRepository extends JpaRepository<ResultPath, Long> {

    List<ResultPath> findByResultId(Long resultId);
}
