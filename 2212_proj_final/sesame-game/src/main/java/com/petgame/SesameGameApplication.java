package com.petgame;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class SesameGameApplication {

    public static void main(String[] args) {
        SpringApplication.run(SesameGameApplication.class, args);
    }

} 