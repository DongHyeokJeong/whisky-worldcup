package com.whisky.worldcup.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "brand")
public class Brand {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name_en", nullable = false, unique = true)
    private String nameEn;

    @Column(name = "name_kr", nullable = false)
    private String nameKr;

    @Column(nullable = false)
    private String category;

    @Column(nullable = false)
    private String country;

    @Column(nullable = false)
    private String icon;

    protected Brand() {
    }

    public Brand(String nameEn, String nameKr, String category, String country, String icon) {
        this.nameEn = nameEn;
        this.nameKr = nameKr;
        this.category = category;
        this.country = country;
        this.icon = icon;
    }

    public Long getId() {
        return id;
    }

    public String getNameEn() {
        return nameEn;
    }

    public String getNameKr() {
        return nameKr;
    }

    public String getCategory() {
        return category;
    }

    public String getCountry() {
        return country;
    }

    public String getIcon() {
        return icon;
    }
}
