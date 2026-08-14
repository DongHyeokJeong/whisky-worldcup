package com.whisky.worldcup.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "distillery")
public class Distillery {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "brand_id", nullable = false, unique = true)
    private Brand brand;

    @Column(nullable = false)
    private Integer founded;

    @Column(nullable = false)
    private String region;

    @Column(nullable = false, length = 1000)
    private String character;

    @Column(nullable = false, length = 1000)
    private String style;

    @Column(length = 1000)
    private String trivia;

    protected Distillery() {
    }

    public Distillery(Brand brand, Integer founded, String region, String character, String style, String trivia) {
        this.brand = brand;
        this.founded = founded;
        this.region = region;
        this.character = character;
        this.style = style;
        this.trivia = trivia;
    }

    public Long getId() {
        return id;
    }

    public Brand getBrand() {
        return brand;
    }

    public Integer getFounded() {
        return founded;
    }

    public String getRegion() {
        return region;
    }

    public String getCharacter() {
        return character;
    }

    public String getStyle() {
        return style;
    }

    public String getTrivia() {
        return trivia;
    }
}
