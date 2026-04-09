package com.product.backend.product_backend.repository;

import com.product.backend.product_backend.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Integer> {
}