package com.example.bookstore_backend.controller;

import com.example.bookstore_backend.model.CartItem;
import com.example.bookstore_backend.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
    @RequestMapping("/api/cart")
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class CartController {

    @Autowired
    private CartService cartService;

    @PostMapping
    public CartItem addToCart(@RequestParam Long bookId) {
        return cartService.addToCart(bookId);
    }

    @GetMapping
    public List<CartItem> getCart() {
        return cartService.getCartItems();
    }

    @DeleteMapping("/{id}")
    public void remove(@PathVariable Long id) {
        cartService.removeFromCart(id);
    }

    @PostMapping("/checkout")
    public ResponseEntity<String> checkout() {
        cartService.clearCart();
        return ResponseEntity.ok("Order placed successfully");
    }
    }


