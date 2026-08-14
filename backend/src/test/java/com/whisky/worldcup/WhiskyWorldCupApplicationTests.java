package com.whisky.worldcup;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

// Full-context smoke test: verifies Security + JPA + JWT wiring boots cleanly,
// including the data.sql seed running against the dev H2 profile (default).
@SpringBootTest
class WhiskyWorldCupApplicationTests {

    @Test
    void contextLoads() {
    }
}
