package com.example.shoplist.model;

public class ShopListEntity {
    private Long id;
    private String name;
    private int count;
    private boolean bought;
    public ShopListEntity(){}
    public ShopListEntity(Long id, String name, int count){
        this.id = id;
        this.name = name;
        this.count = count;
        this.bought = false;
    }
    public Long getId() {
        return id;
    }
    public String getName(){
        return name;
    }
    public int getCount(){
        return count;
    }
    public void setBought(boolean bought){
        this.bought = bought;
    }
    public boolean isBought(){
        return bought;
    }
}
