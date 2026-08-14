package com.whisky.worldcup.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "expression")
public class Expression {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "brand_id", nullable = false)
    private Brand brand;

    @Column(name = "name_en", nullable = false)
    private String nameEn;

    @Column(name = "name_kr", nullable = false)
    private String nameKr;

    @Column(name = "price_band", nullable = false)
    private Integer priceBand;

    @Column(length = 500)
    private String note;

    protected Expression() {
    }

    public Expression(Brand brand, String nameEn, String nameKr, Integer priceBand, String note) {
        this.brand = brand;
        this.nameEn = nameEn;
        this.nameKr = nameKr;
        this.priceBand = priceBand;
        this.note = note;
    }

    public Long getId() {
        return id;
    }

    public Brand getBrand() {
        return brand;
    }

    public String getNameEn() {
        return nameEn;
    }

    public String getNameKr() {
        return nameKr;
    }

    public Integer getPriceBand() {
        return priceBand;
    }

    public String getNote() {
        return note;
    }
}
