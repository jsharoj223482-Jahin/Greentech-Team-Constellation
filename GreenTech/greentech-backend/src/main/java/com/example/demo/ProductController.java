package com.example.demo;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.http.ResponseEntity;
import jakarta.persistence.*;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*") 
public class ProductController {

    @Autowired 
    private ProductRepository productRepository;

    @GetMapping
    public List<Product> getAllProducts(@RequestParam(required = false) Long categoryId) {
        if (categoryId != null) {
            return productRepository.findAll()
                                    .stream()
                                    .filter(p -> categoryId.equals(p.categoryId))
                                    .toList();
        }
        return productRepository.findAll();
    }

    @PostMapping
    public Product addProduct(@RequestBody Product product) {
        return productRepository.save(product);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
        if (!productRepository.existsById(id)) {
            return ResponseEntity.badRequest().body("Product not found inside inventory records!");
        }
        productRepository.deleteById(id);
        return ResponseEntity.ok("Product successfully removed from database!");
    }
}

interface ProductRepository extends JpaRepository<Product, Long> {
    
    @Query("SELECT p FROM Product p WHERE p.categoryId = :catId")
    List<Product> findByCategoryId(@Param("catId") Integer catId);
}

@Entity 
@Table(name = "products")
class Product {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY) 
    public Long id;
    
    public String name;
    public String description;
    public double price;
    public String imageUrl;
    
    @Column(name = "category_id")
    public Long categoryId; 
}