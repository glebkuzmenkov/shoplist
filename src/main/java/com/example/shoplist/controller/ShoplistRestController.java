package com.example.shoplist.controller;

import com.example.shoplist.model.ShopListEntity;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tools.jackson.databind.ObjectMapper;

import java.io.File;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/shoplist")
@CrossOrigin(origins = "*")
public class ShoplistRestController {
    private Map<Long, ShopListEntity> entities = new ConcurrentHashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    //public ShoplistRestController() {}

    @GetMapping
    public ResponseEntity<List<ShopListEntity>> sowList() {
        List<ShopListEntity> shoplist = new ArrayList<>(entities.values());
        return ResponseEntity.ok(shoplist);
    }

    @PostMapping
    public ResponseEntity<ShopListEntity> addItem(@RequestBody ShopListEntity entity) {
        if (entity.getName() == null || entity.getName().trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        Long newId = idGenerator.getAndIncrement();
        ShopListEntity newItem = new ShopListEntity(newId, entity.getName().trim(), entity.getCount());
        entities.put(newId, newItem);
        return ResponseEntity.ok(newItem);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteItem(@PathVariable Long id){
        if (entities.remove(id) != null) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
    @PutMapping("/{id}/mark")
    public ResponseEntity<ShopListEntity> markBought(@PathVariable Long id){
        ShopListEntity entity = entities.get(id);
        if (entity == null)
            return ResponseEntity.notFound().build();
        entity.setBought(!entity.isBought());
        return ResponseEntity.ok(entity);
    }
}
