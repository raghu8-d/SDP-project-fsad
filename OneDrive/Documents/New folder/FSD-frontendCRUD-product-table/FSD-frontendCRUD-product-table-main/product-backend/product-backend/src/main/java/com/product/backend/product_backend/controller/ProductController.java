package com.product.backend.product_backend.controller;

import com.product.backend.product_backend.model.Product;
import com.product.backend.product_backend.repository.ProductRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/products")
public class ProductController {

    private final ProductRepository repo;

    public ProductController(ProductRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Product> getAllProducts() {
        return repo.findAll();
    }

    @PostMapping
    public Product createProduct(@RequestBody Product product) {
        return repo.save(product);
    }

    @PutMapping("/{id}")
    public Product updateProduct(@PathVariable int id, @RequestBody Product p) {
        Product existing = repo.findById(id).orElseThrow();
        existing.setName(p.getName());
        existing.setOs(p.getOs());
        existing.setPrice(p.getPrice());
        return repo.save(existing);
    }

    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable int id) {
        repo.deleteById(id);
    }
}